import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getBlogById, listBlogs, upsertSeoMeta } from "@/lib/repository";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { blogSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ blogs: listBlogs() });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = blogSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid blog" }, { status: 400 });
  }
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const db = getDb();
  if (db.prepare("SELECT id FROM blogs WHERE slug = ?").get(slug)) {
    return NextResponse.json({ error: "A blog post with this slug already exists" }, { status: 409 });
  }

  const readTime = data.read_time || estimateReadingTime(data.content);
  const info = db
    .prepare(`
      INSERT INTO blogs (
        title, slug, category_id, excerpt, content, cover_image,
        author_name, author_role, author_avatar, tags_json, read_time, status, published_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      data.title,
      slug,
      data.category_id ?? null,
      data.excerpt,
      data.content,
      data.cover_image,
      data.author_name,
      data.author_role,
      data.author_avatar,
      JSON.stringify(data.tags),
      readTime,
      data.status,
      data.published_at || new Date().toISOString()
    );

  upsertSeoMeta({
    entity_type: "blog",
    entity_key: slug,
    meta_title: `${data.title} | NexaCore Blog`,
    meta_description: data.excerpt.slice(0, 160),
    meta_keywords: data.tags.join(", "),
    canonical_url: `/blog/${slug}`,
    og_title: data.title,
    og_description: data.excerpt,
    og_image: data.cover_image || "/images/products/custom-solutions.jpg",
    twitter_card: "summary_large_image",
    robots_index: data.status === "published",
    robots_follow: true,
    focus_keyword: data.tags[0]?.toLowerCase() || "",
    schema_markup: "",
  });

  return NextResponse.json({ blog: getBlogById(Number(info.lastInsertRowid)) }, { status: 201 });
}
