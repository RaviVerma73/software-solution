import type { MetadataRoute } from "next";
import { listAllSeoMeta, listBlogs, listCategories, listProducts } from "@/lib/repository";
import { getSiteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const seoList = listAllSeoMeta();
  const noIndexSet = new Set(
    seoList
      .filter((s) => !s.robots_index)
      .map((s) => `${s.entity_type}:${s.entity_key}`)
  );

  const staticRoutes = [
    { key: "home", path: "/", priority: 1.0, freq: "weekly" as const },
    { key: "products", path: "/products", priority: 0.95, freq: "weekly" as const },
    { key: "services", path: "/services", priority: 0.9, freq: "monthly" as const },
    { key: "about", path: "/about", priority: 0.8, freq: "monthly" as const },
    { key: "blog", path: "/blog", priority: 0.85, freq: "daily" as const },
    { key: "contact", path: "/contact", priority: 0.8, freq: "monthly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const r of staticRoutes) {
    if (!noIndexSet.has(`page:${r.key}`)) {
      entries.push({
        url: `${base}${r.path}`,
        lastModified: new Date(),
        changeFrequency: r.freq,
        priority: r.priority,
      });
    }
  }

  for (const p of listProducts({ publishedOnly: true })) {
    if (!noIndexSet.has(`product:${p.slug}`)) {
      entries.push({
        url: `${base}/products/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
  }

  for (const b of listBlogs({ publishedOnly: true })) {
    if (!noIndexSet.has(`blog:${b.slug}`)) {
      entries.push({
        url: `${base}/blog/${b.slug}`,
        lastModified: b.updated_at ? new Date(b.updated_at) : new Date(),
        changeFrequency: "monthly",
        priority: 0.78,
      });
    }
  }

  for (const c of listCategories("product")) {
    if (!noIndexSet.has(`category:${c.slug}`)) {
      entries.push({
        url: `${base}/products?category=${c.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
