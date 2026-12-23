import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { BlogListClient } from "@/components/BlogListClient";
import { listBlogs, listCategories } from "@/lib/repository";
import { buildBreadcrumbSchema, buildDynamicMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return buildDynamicMetadata("page", "blog", {
    title: "Insights & Engineering Blog | NexaCore",
    description:
      "Articles on Next.js architecture, technical SEO, ERP automation, music distribution tech, and enterprise SaaS strategy.",
    path: "/blog",
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string }>;
}) {
  const { category, tag } = await searchParams;
  const blogs = listBlogs({ publishedOnly: true });
  const categories = listCategories("blog");

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="relative bg-gradient-to-b from-slate-50 to-white pb-10 pt-32">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <BookOpen className="h-3.5 w-3.5" />
            Insights & Playbooks
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#071029] sm:text-5xl">
            Engineering, SaaS & <span className="text-gradient-brand">Growth Journal</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Practical guides written by our architects, designers, and SEO strategists.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/70 pb-20 pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListClient
            blogs={blogs}
            categories={categories}
            initialCategory={category || "all"}
            initialTag={tag || ""}
          />
        </div>
      </section>
    </PublicShell>
  );
}
