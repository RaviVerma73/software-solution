import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { listCategories, upsertSeoMeta } from "@/lib/repository";
import { slugify } from "@/lib/utils";
import { categorySchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ categories: listCategories() });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid category" }, { status: 400 });
    }
    const data = parsed.data;
    const slug = slugify(data.slug || data.name);
    const db = getDb();
    const exists = db.prepare("SELECT id FROM categories WHERE slug = ?").get(slug);
    if (exists) return NextResponse.json({ error: "Category slug already exists" }, { status: 409 });

    const info = db
      .prepare("INSERT INTO categories (name, slug, type, description, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?)")
      .run(data.name, slug, data.type, data.description, data.icon, data.sort_order);

    upsertSeoMeta({
      entity_type: "category",
      entity_key: slug,
      meta_title: `${data.name} | NexaCore`,
      meta_description: data.description || `Explore ${data.name} from NexaCore.`,
      meta_keywords: data.name,
      canonical_url: data.type === "product" ? `/products?category=${slug}` : `/blog?category=${slug}`,
      og_title: data.name,
      og_description: data.description,
      og_image: "/images/products/custom-solutions.jpg",
      twitter_card: "summary_large_image",
      robots_index: true,
      robots_follow: true,
      focus_keyword: data.name.toLowerCase(),
      schema_markup: "",
    });

    const row = db.prepare("SELECT * FROM categories WHERE id = ?").get(Number(info.lastInsertRowid));
    return NextResponse.json({ category: row }, { status: 201 });
  } catch (err) {
    console.error("Create category error:", err);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
