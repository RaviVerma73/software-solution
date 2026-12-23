import { NextRequest, NextResponse } from "next/server";
import { listBlogs, listCategories } from "@/lib/repository";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const categorySlug = searchParams.get("category") || undefined;
  const tag = searchParams.get("tag") || undefined;
  const search = searchParams.get("search") || undefined;

  const blogs = listBlogs({ publishedOnly: true, categorySlug, tag, search });
  const categories = listCategories("blog");

  return NextResponse.json({ blogs, categories });
}
