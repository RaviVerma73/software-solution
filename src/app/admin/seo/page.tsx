import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  listAllSeoMeta,
  listBlogs,
  listCategories,
  listProducts,
} from "@/lib/repository";
import { AdminShell } from "@/components/admin/AdminShell";
import { SeoManagerClient } from "@/components/admin/SeoManagerClient";
import type { SeoEntityType } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const records = listAllSeoMeta();
  const products = listProducts();
  const blogs = listBlogs();
  const categories = listCategories();

  const targets: { entity_type: SeoEntityType; entity_key: string; label: string; path: string }[] = [
    { entity_type: "page", entity_key: "home", label: "Home Page", path: "/" },
    { entity_type: "page", entity_key: "products", label: "Products Catalog", path: "/products" },
    { entity_type: "page", entity_key: "services", label: "Services Page", path: "/services" },
    { entity_type: "page", entity_key: "about", label: "About Us Page", path: "/about" },
    { entity_type: "page", entity_key: "blog", label: "Blog Listing", path: "/blog" },
    { entity_type: "page", entity_key: "contact", label: "Contact Page", path: "/contact" },
    ...products.map((p) => ({
      entity_type: "product" as const,
      entity_key: p.slug,
      label: p.name,
      path: `/products/${p.slug}`,
    })),
    ...blogs.map((b) => ({
      entity_type: "blog" as const,
      entity_key: b.slug,
      label: b.title,
      path: `/blog/${b.slug}`,
    })),
    ...categories.map((c) => ({
      entity_type: "category" as const,
      entity_key: c.slug,
      label: c.name,
      path: c.type === "product" ? `/products?category=${c.slug}` : `/blog?category=${c.slug}`,
    })),
  ];

  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      title="Dynamic SEO Management"
      subtitle="Independently manage meta tags, canonical URLs, Open Graph, robots directives, focus keywords & JSON-LD schema for every page."
    >
      <SeoManagerClient initialRecords={records} targets={targets} />
    </AdminShell>
  );
}
