import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { listTestimonials } from "@/lib/repository";
import { testimonialSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ testimonials: listTestimonials(false) });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = testimonialSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  const d = parsed.data;
  const info = getDb()
    .prepare(
      "INSERT INTO testimonials (name, role, company, quote, rating, avatar, product_name, is_featured, sort_order, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
    .run(d.name, d.role, d.company, d.quote, d.rating, d.avatar, d.product_name, d.is_featured ? 1 : 0, d.sort_order, d.status);
  return NextResponse.json({ id: Number(info.lastInsertRowid) }, { status: 201 });
}
