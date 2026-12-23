"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import type { Blog, Category } from "@/lib/types";
import { formatDate, slugify } from "@/lib/utils";
import { ImageUploadInput } from "./ImageUploadInput";

export function BlogsClient({
  initialBlogs,
  categories,
  canDelete,
}: {
  initialBlogs: Blog[];
  categories: Category[];
  canDelete: boolean;
}) {
  const [items, setItems] = useState<Blog[]>(initialBlogs);
  const [editing, setEditing] = useState<{
    id?: number;
    title: string;
    slug: string;
    category_id: number | null;
    excerpt: string;
    content: string;
    cover_image: string;
    author_name: string;
    author_role: string;
    tagsText: string;
    status: "published" | "draft";
  } | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/blogs");
    if (res.ok) setItems((await res.json()).blogs);
  }

  function openEdit(b?: Blog) {
    if (!b) {
      setEditing({
        title: "",
        slug: "",
        category_id: categories[0]?.id ?? null,
        excerpt: "",
        content: "## Introduction\n\nWrite your article using clean markdown headings (##, ###), bullet lists (- item), **bold**, and > blockquotes.",
        cover_image: "/images/products/custom-solutions.jpg",
        author_name: "NexaCore Editorial",
        author_role: "Engineering Team",
        tagsText: "SaaS, Engineering",
        status: "published",
      });
    } else {
      setEditing({
        id: b.id,
        title: b.title,
        slug: b.slug,
        category_id: b.category_id,
        excerpt: b.excerpt,
        content: b.content,
        cover_image: b.cover_image,
        author_name: b.author_name,
        author_role: b.author_role,
        tagsText: b.tags.join(", "),
        status: b.status,
      });
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await fetch(editing.id ? `/api/admin/blogs/${editing.id}` : "/api/admin/blogs", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editing.title,
        slug: editing.slug || slugify(editing.title),
        category_id: editing.category_id || null,
        excerpt: editing.excerpt,
        content: editing.content,
        cover_image: editing.cover_image,
        author_name: editing.author_name,
        author_role: editing.author_role,
        tags: editing.tagsText.split(",").map((x) => x.trim()).filter(Boolean),
        status: editing.status,
      }),
    });
    setSaving(false);
    if (res.ok) {
      await refresh();
      setEditing(null);
    }
  }

  async function handleDelete(id: number, title: string) {
    if (!confirm(`Delete blog "${title}"?`)) return;
    if ((await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" })).ok) refresh();
  }

  const inputClass = "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500";

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-600">{items.length} blog posts</p>
        <button type="button" onClick={() => openEdit()} className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white">
          <Plus className="h-4 w-4" />
          Write Article
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3">Article</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Published</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5">
                    <p className="max-w-md truncate font-bold text-[#071029]">{b.title}</p>
                    <p className="font-mono text-[11px] text-slate-400">/blog/{b.slug}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs text-slate-600">{b.category_name || "—"}</td>
                  <td className="px-6 py-3.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${b.status === "published" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-xs text-slate-500">{formatDate(b.published_at)}</td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link href={`/blog/${b.slug}`} target="_blank" className="rounded-lg p-2 text-slate-400 hover:text-blue-600"><ExternalLink className="h-4 w-4" /></Link>
                      <button type="button" onClick={() => openEdit(b)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button>
                      {canDelete && (
                        <button type="button" onClick={() => handleDelete(b.id, b.title)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="max-h-[92vh] w-full max-w-4xl space-y-4 overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-2xl font-bold text-[#071029]">
                {editing.id ? "Edit Article" : "New Blog Article"}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-full bg-slate-100 p-2"><X className="h-4 w-4" /></button>
            </div>
            <input required placeholder="Article Title" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} className={inputClass} />
            <div className="grid gap-3 sm:grid-cols-3">
              <input required placeholder="slug" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })} className={inputClass} />
              <select value={editing.category_id ?? ""} onChange={(e) => setEditing({ ...editing, category_id: e.target.value ? Number(e.target.value) : null })} className={inputClass}>
                <option value="">Uncategorized</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as "published" | "draft" })} className={inputClass}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <textarea required rows={2} placeholder="Short Excerpt" value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} className={inputClass} />
            <ImageUploadInput label="Cover Image" value={editing.cover_image} onChange={(url) => setEditing({ ...editing, cover_image: url })} />
            <textarea required rows={10} placeholder="Article content (Markdown supported)" value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} className={`${inputClass} font-mono text-xs`} />
            <div className="grid gap-3 sm:grid-cols-3">
              <input placeholder="Author Name" value={editing.author_name} onChange={(e) => setEditing({ ...editing, author_name: e.target.value })} className={inputClass} />
              <input placeholder="Author Role" value={editing.author_role} onChange={(e) => setEditing({ ...editing, author_role: e.target.value })} className={inputClass} />
              <input placeholder="Tags (comma separated)" value={editing.tagsText} onChange={(e) => setEditing({ ...editing, tagsText: e.target.value })} className={inputClass} />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-6 py-2.5 text-xs font-semibold text-white">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Article
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
