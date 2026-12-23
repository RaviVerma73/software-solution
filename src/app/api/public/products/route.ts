import { NextRequest, NextResponse } from "next/server";
import { listCategories, listProducts } from "@/lib/repository";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const categorySlug = searchParams.get("category") || undefined;
  const search = searchParams.get("search") || undefined;
  const featuredOnly = searchParams.get("featured") === "true";

  const products = listProducts({ publishedOnly: true, categorySlug, search, featuredOnly });
  const categories = listCategories("product");

  return NextResponse.json({ products, categories });
}
