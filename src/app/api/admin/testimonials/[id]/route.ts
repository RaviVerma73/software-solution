import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { testimonialSchema } from "@/lib/validators";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const parsed = testimonialSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  const d = parsed.data;
  getDb()
    .prepare(
      "UPDATE testimonials SET name = ?, role = ?, company = ?, quote = ?, rating = ?, avatar = ?, product_name = ?, is_featured = ?, sort_order = ?, status = ? WHERE id = ?"
    )
    .run(d.name, d.role, d.company, d.quote, d.rating, d.avatar, d.product_name, d.is_featured ? 1 : 0, d.sort_order, d.status, Number(id));
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
  const { id } = await params;
  getDb().prepare("DELETE FROM testimonials WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
