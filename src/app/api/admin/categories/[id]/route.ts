import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { categorySchema } from "@/lib/validators";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const db = getDb();
  const existing = db.prepare("SELECT * FROM categories WHERE id = ?").get(Number(id)) as
    | { id: number; slug: string }
    | undefined;
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await req.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const data = parsed.data;
  const newSlug = slugify(data.slug || data.name);
  db.prepare(
    "UPDATE categories SET name = ?, slug = ?, type = ?, description = ?, icon = ?, sort_order = ? WHERE id = ?"
  ).run(data.name, newSlug, data.type, data.description, data.icon, data.sort_order, existing.id);

  if (newSlug !== existing.slug) {
    db.prepare("UPDATE seo_meta SET entity_key = ? WHERE entity_type = 'category' AND entity_key = ?").run(
      newSlug,
      existing.slug
    );
  }
  return NextResponse.json({ category: db.prepare("SELECT * FROM categories WHERE id = ?").get(existing.id) });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
  const { id } = await params;
  const db = getDb();
  const existing = db.prepare("SELECT slug FROM categories WHERE id = ?").get(Number(id)) as
    | { slug: string }
    | undefined;
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  db.prepare("DELETE FROM categories WHERE id = ?").run(Number(id));
  db.prepare("DELETE FROM seo_meta WHERE entity_type = 'category' AND entity_key = ?").run(existing.slug);
  return NextResponse.json({ ok: true });
}
