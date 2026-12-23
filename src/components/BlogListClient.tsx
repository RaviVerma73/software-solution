"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Search, Tag } from "lucide-react";
import type { Blog, Category } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function BlogListClient({
  blogs,
  categories,
  initialCategory = "all",
  initialTag = "",
}: {
  blogs: Blog[];
  categories: Category[];
  initialCategory?: string;
  initialTag?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [tag, setTag] = useState(initialTag);
  const [search, setSearch] = useState("");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    blogs.forEach((b) => b.tags.forEach((t) => set.add(t)));
    return Array.from(set).slice(0, 12);
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((b) => {
      const catOk = category === "all" || b.category_slug === category;
      const tagOk = !tag || b.tags.some((t) => t.toLowerCase() === tag.toLowerCase());
      const qOk =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && tagOk && qOk;
    });
  }, [blogs, category, tag, search]);

  return (
    <div>
      {/* Search & Category Controls */}
      <div className="mb-8 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                category === "all"
                  ? "bg-[#071029] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === cat.slug
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, keywords..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Tags */}
        {allTags.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Tag className="h-3 w-3" />
              Tags:
            </span>
            {tag && (
              <button
                type="button"
                onClick={() => setTag("")}
                className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600"
              >
                Clear ×
              </button>
            )}
            {allTags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(tag === t ? "" : t)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  tag === t
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                #{t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Blog Cards */}
      {filtered.length > 0 ? (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.slug}`}
              className="card-hover-glow group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#060e24]">
                <Image
                  src={blog.cover_image || "/images/products/custom-solutions.jpg"}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {blog.category_name && (
                  <span className="absolute left-4 top-4 rounded-full bg-[#04091a]/80 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                    {blog.category_name}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(blog.published_at)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {blog.read_time} min read
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#071029] transition group-hover:text-blue-700">
                  {blog.title}
                </h2>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {blog.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    {blog.author_name}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-slate-900">No articles found</p>
          <p className="mt-1 text-sm text-slate-500">Try clearing your search or filters.</p>
        </div>
      )}
    </div>
  );
}
