import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";
import { ArrowLeft, Calendar, ChevronRight, Clock, Tag } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { getBlogBySlug, getSeoMeta, listBlogs } from "@/lib/repository";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildDynamicMetadata,
  parseCustomSchema,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return { title: "Article Not Found | NexaCore" };

  return buildDynamicMetadata("blog", blog.slug, {
    title: `${blog.title} | NexaCore Blog`,
    description: blog.excerpt,
    keywords: blog.tags.join(", "),
    path: `/blog/${blog.slug}`,
    ogImage: blog.cover_image,
    type: "article",
  });
}

// Safe lightweight markdown renderer (zero dangerouslySetInnerHTML XSS risk)
function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#071029]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function ArticleBody({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);
  return (
    <div className="prose-article">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith("### ")) {
          return <h3 key={idx}>{trimmed.slice(4)}</h3>;
        }
        if (trimmed.startsWith("## ")) {
          return <h2 key={idx}>{trimmed.slice(3)}</h2>;
        }
        if (trimmed.startsWith("> ")) {
          return <blockquote key={idx}>{renderInline(trimmed.slice(2))}</blockquote>;
        }
        const lines = trimmed.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return (
            <ul key={idx}>
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
          return (
            <ol key={idx}>
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.trim().replace(/^\d+\.\s+/, ""))}</li>
              ))}
            </ol>
          );
        }
        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const related = listBlogs({
    publishedOnly: true,
    excludeSlug: blog.slug,
    limit: 3,
  });

  const seo = getSeoMeta("blog", blog.slug);
  const customSchema = parseCustomSchema(seo?.schema_markup);

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: blog.title, path: `/blog/${blog.slug}` },
        ])}
      />
      <JsonLd data={buildArticleSchema(blog)} />
      {customSchema && <JsonLd data={customSchema} />}

      <article className="bg-white pb-20 pt-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-blue-600">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="line-clamp-1 text-slate-800">{blog.title}</span>
          </nav>

          {blog.category_name && (
            <span className="inline-flex rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              {blog.category_name}
            </span>
          )}

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#071029] sm:text-5xl">
            {blog.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">{blog.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 font-display text-sm font-bold text-white">
                {blog.author_name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-bold text-[#071029]">{blog.author_name}</p>
                <p className="text-xs text-slate-500">{blog.author_role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-blue-500" />
                {formatDate(blog.published_at)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-purple-500" />
                {blog.read_time} min read
              </span>
            </div>
          </div>

          <div className="relative my-8 aspect-[16/9] overflow-hidden rounded-3xl bg-[#060e24] shadow-xl">
            <Image
              src={blog.cover_image || "/images/products/custom-solutions.jpg"}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <ArticleBody content={blog.content} />

          {/* Tags */}
          {blog.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-6">
              <Tag className="h-4 w-4 text-slate-400" />
              {blog.tags.map((t) => (
                <Link
                  key={t}
                  href={`/blog?tag=${encodeURIComponent(t)}`}
                  className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
                >
                  #{t}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all articles
            </Link>
          </div>
        </div>
      </article>

      {/* Related Blogs */}
      {related.length > 0 && (
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-display text-2xl font-extrabold text-[#071029]">
              Related Insights
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="card-hover-glow overflow-hidden rounded-3xl border border-slate-200 bg-white"
                >
                  <div className="relative aspect-[16/10] bg-[#060e24]">
                    <Image
                      src={item.cover_image || "/images/products/custom-solutions.jpg"}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-bold text-[#071029]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600">{item.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
