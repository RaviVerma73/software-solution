import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { listAllSeoMeta, upsertSeoMeta } from "@/lib/repository";
import { seoMetaSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ seo: listAllSeoMeta() });
}

export async function PUT(req: Request) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = seoMetaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid SEO fields" }, { status: 400 });
  }

  if (parsed.data.schema_markup && parsed.data.schema_markup.trim()) {
    try {
      JSON.parse(parsed.data.schema_markup);
    } catch {
      return NextResponse.json({ error: "Schema Markup must be valid JSON-LD" }, { status: 400 });
    }
  }

  const saved = upsertSeoMeta(parsed.data);
  return NextResponse.json({ seo: saved });
}
