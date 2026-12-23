import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { listServices } from "@/lib/repository";
import { slugify } from "@/lib/utils";
import { serviceSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ services: listServices(false) });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid service" }, { status: 400 });
  }
  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const db = getDb();
  const info = db
    .prepare(`
      INSERT INTO services (title, slug, short_description, description, icon, features_json, deliverables_json, image, is_featured, sort_order, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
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
      data.status
    );
  const service = listServices(false).find((s) => s.id === Number(info.lastInsertRowid));
  return NextResponse.json({ service }, { status: 201 });
}
