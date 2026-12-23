import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getProductById, listProducts, upsertSeoMeta } from "@/lib/repository";
import { slugify } from "@/lib/utils";
import { productSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ products: listProducts() });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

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
    const slug = slugify(data.slug || data.name);
    if (!slug) return NextResponse.json({ error: "Valid slug required" }, { status: 400 });

    const db = getDb();
    const exists = db.prepare("SELECT id FROM products WHERE slug = ?").get(slug);
    if (exists) {
      return NextResponse.json({ error: "A product with this slug already exists" }, { status: 409 });
    }

    const info = db
      .prepare(`
        INSERT INTO products (
          name, slug, category_id, tagline, short_description, overview,
          banner_image, cover_image, gallery_json, features_json, modules_json,
          benefits_json, industries_json, technologies_json, faqs_json,
          live_demo_url, pricing_label, version, is_featured, status, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        data.name,
        slug,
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
        data.sort_order
      );

    upsertSeoMeta({
      entity_type: "product",
      entity_key: slug,
      meta_title: `${data.name} | NexaCore`,
      meta_description: data.short_description.slice(0, 160),
      meta_keywords: `${data.name}, ${data.industries.join(", ")}`,
      canonical_url: `/products/${slug}`,
      og_title: `${data.name} — ${data.tagline || data.short_description.slice(0, 60)}`,
      og_description: data.short_description,
      og_image: data.cover_image || data.banner_image || "/images/products/custom-solutions.jpg",
      twitter_card: "summary_large_image",
      robots_index: data.status === "published",
      robots_follow: true,
      focus_keyword: data.name.toLowerCase(),
      schema_markup: "",
    });

    const created = getProductById(Number(info.lastInsertRowid));
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    console.error("Create product error:", err);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
