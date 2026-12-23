import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getBlogById } from "@/lib/repository";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { blogSchema } from "@/lib/validators";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = getBlogById(Number(id));
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await req.json();
  const parsed = blogSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const data = parsed.data;
  const newSlug = slugify(data.slug || data.title);
  const db = getDb();
  if (newSlug !== existing.slug) {
    const clash = db.prepare("SELECT id FROM blogs WHERE slug = ? AND id != ?").get(newSlug, existing.id);
    if (clash) return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
  }

  db.prepare(`
    UPDATE blogs SET
      title = ?, slug = ?, category_id = ?, excerpt = ?, content = ?, cover_image = ?,
      author_name = ?, author_role = ?, author_avatar = ?, tags_json = ?, read_time = ?,
      status = ?, published_at = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    data.title,
    newSlug,
    data.category_id ?? null,
    data.excerpt,
    data.content,
    data.cover_image,
    data.author_name,
    data.author_role,
    data.author_avatar,
    JSON.stringify(data.tags),
    data.read_time || estimateReadingTime(data.content),
    data.status,
    data.published_at || existing.published_at,
    existing.id
  );

  if (newSlug !== existing.slug) {
    db.prepare(
      "UPDATE seo_meta SET entity_key = ?, canonical_url = ? WHERE entity_type = 'blog' AND entity_key = ?"
    ).run(newSlug, `/blog/${newSlug}`, existing.slug);
  }
  return NextResponse.json({ blog: getBlogById(existing.id) });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
  const { id } = await params;
  const existing = getBlogById(Number(id));
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const db = getDb();
  db.prepare("DELETE FROM blogs WHERE id = ?").run(existing.id);
  db.prepare("DELETE FROM seo_meta WHERE entity_type = 'blog' AND entity_key = ?").run(existing.slug);
  return NextResponse.json({ ok: true });
}
