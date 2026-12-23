import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { listServices } from "@/lib/repository";
import { slugify } from "@/lib/utils";
import { serviceSchema } from "@/lib/validators";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const db = getDb();
  db.prepare(`
    UPDATE services SET title = ?, slug = ?, short_description = ?, description = ?, icon = ?,
    features_json = ?, deliverables_json = ?, image = ?, is_featured = ?, sort_order = ?, status = ?
    WHERE id = ?
  `).run(
    data.title,
    slug,
    data.short_description,
    data.description,
    data.icon,
    JSON.stringify(data.features),
    JSON.stringify(data.deliverables),
    data.image,
    data.is_featured ? 1 : 0,
    data.sort_order,
    data.status,
    Number(id)
  );
  const service = listServices(false).find((s) => s.id === Number(id));
  return NextResponse.json({ service });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
  const { id } = await params;
  getDb().prepare("DELETE FROM services WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
