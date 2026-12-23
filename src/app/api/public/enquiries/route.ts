import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { enquiryCreateSchema } from "@/lib/validators";
import { sanitizePlainText } from "@/lib/utils";

// Lightweight in-memory rate limiter (per IP, 8 requests per 10 minutes)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= 8) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = enquiryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check all required fields." },
        { status: 400 }
      );
    }

    // Honeypot triggered — pretend success silently to deter bots
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: 0 }, { status: 201 });
    }

    const db = getDb();
    const info = db
      .prepare(`
        INSERT INTO enquiries (
          type, name, email, phone, company, product_id, product_name, subject, message, source_page, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')
      `)
      .run(
        parsed.data.type,
        sanitizePlainText(parsed.data.name, 120),
        parsed.data.email.trim().toLowerCase(),
        sanitizePlainText(parsed.data.phone, 40),
        sanitizePlainText(parsed.data.company, 140),
        parsed.data.product_id ?? null,
        sanitizePlainText(parsed.data.product_name, 180),
        sanitizePlainText(parsed.data.subject || `${parsed.data.type.toUpperCase()} enquiry`, 220),
        sanitizePlainText(parsed.data.message, 3000),
        sanitizePlainText(parsed.data.source_page || "/", 200)
      );

    return NextResponse.json(
      { ok: true, id: Number(info.lastInsertRowid), message: "Thank you! Our team will respond shortly." },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry submit error:", err);
    return NextResponse.json({ error: "Unable to submit your enquiry right now." }, { status: 500 });
  }
}
