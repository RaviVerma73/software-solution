import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getProductById } from "@/lib/repository";
import { slugify } from "@/lib/utils";
import { productSchema } from "@/lib/validators";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = getProductById(Number(id));
  if (!existing) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const newSlug = slugify(data.slug || data.name);
    const db = getDb();

    if (newSlug !== existing.slug) {
      const clash = db
        .prepare("SELECT id FROM products WHERE slug = ? AND id != ?")
        .get(newSlug, existing.id);
      if (clash) {
        return NextResponse.json({ error: "Slug already in use by another product" }, { status: 409 });
      }
    }

    db.prepare(`
      UPDATE products SET
        name = ?, slug = ?, category_id = ?, tagline = ?, short_description = ?, overview = ?,
        banner_image = ?, cover_image = ?, gallery_json = ?, features_json = ?, modules_json = ?,
        benefits_json = ?, industries_json = ?, technologies_json = ?, faqs_json = ?,
        live_demo_url = ?, pricing_label = ?, version = ?, is_featured = ?, status = ?,
        sort_order = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(
      data.name,
      newSlug,
      data.category_id ?? null,
      data.tagline,
      data.short_description,
      data.overview,
      data.banner_image || data.cover_image,
      data.cover_image || data.banner_image,
      JSON.stringify(data.gallery),
      JSON.stringify(data.features),
      JSON.stringify(data.modules),
      JSON.stringify(data.benefits),
      JSON.stringify(data.industries),
      JSON.stringify(data.technologies),
      JSON.stringify(data.faqs),
      data.live_demo_url,
      data.pricing_label,
      data.version,
      data.is_featured ? 1 : 0,
      data.status,
      data.sort_order,
      existing.id
    );

    if (newSlug !== existing.slug) {
      db.prepare(
        "UPDATE seo_meta SET entity_key = ?, canonical_url = ? WHERE entity_type = 'product' AND entity_key = ?"
      ).run(newSlug, `/products/${newSlug}`, existing.slug);
    }

    return NextResponse.json({ product: getProductById(existing.id) });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });

  const { id } = await params;
  const existing = getProductById(Number(id));
  if (!existing) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  const db = getDb();
  db.prepare("DELETE FROM products WHERE id = ?").run(existing.id);
  db.prepare("DELETE FROM seo_meta WHERE entity_type = 'product' AND entity_key = ?").run(existing.slug);
  return NextResponse.json({ ok: true });
}
