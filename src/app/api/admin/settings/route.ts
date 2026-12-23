import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getSiteSettingsBundle, setSetting } from "@/lib/repository";

const ALLOWED_KEYS = new Set([
  "company_info",
  "navigation",
  "footer",
  "social_links",
  "home_content",
  "about_content",
]);

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ settings: getSiteSettingsBundle() });
}

export async function PUT(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });

  const body = (await req.json()) as { key?: string; value?: unknown };
  if (!body.key || !ALLOWED_KEYS.has(body.key) || body.value === undefined) {
    return NextResponse.json({ error: "Invalid setting key or value" }, { status: 400 });
  }

  setSetting(body.key, body.value);
  return NextResponse.json({ ok: true, key: body.key });
}
