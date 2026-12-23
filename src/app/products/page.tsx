import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { listCategories, listProducts } from "@/lib/repository";
import { buildBreadcrumbSchema, buildDynamicMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return buildDynamicMetadata("page", "products", {
    title: "Software Products Catalog | NexaCore",
    description:
      "Explore School ERP, HRMS, Music Distribution, CRM, Billing & Inventory software, and custom enterprise solutions.",
    path: "/products",
  });
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const products = listProducts({ publishedOnly: true });
  const categories = listCategories("product");

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  return (
    <PublicShell>
      <JsonLd data={breadcrumb} />
      <section className="bg-navy-hero relative overflow-hidden pb-16 pt-32 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            Our Software Suite
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Enterprise Software <span className="text-gradient-hero">Built to Scale</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Choose from our flagship cloud-native SaaS platforms—or customize any solution to fit
            your exact organizational workflows.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/75 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductsCatalogClient
            products={products}
            categories={categories}
            initialCategory={category || "all"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
