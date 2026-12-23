"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { Category, Product, ProductFAQ, ProductFeature, ProductModule } from "@/lib/types";
import { ImageUploadInput } from "./ImageUploadInput";
import { slugify } from "@/lib/utils";

type DraftProduct = {
  id?: number;
  name: string;
  slug: string;
  category_id: number | null;
  tagline: string;
  short_description: string;
  overview: string;
  banner_image: string;
  cover_image: string;
  galleryText: string;
  features: ProductFeature[];
  modules: ProductModule[];
  benefitsText: string;
  industriesText: string;
  technologiesText: string;
  faqs: ProductFAQ[];
  live_demo_url: string;
  pricing_label: string;
  version: string;
  is_featured: boolean;
  status: "published" | "draft";
  sort_order: number;
};

function toDraft(p?: Product): DraftProduct {
  if (!p) {
    return {
      name: "",
      slug: "",
      category_id: null,
      tagline: "",
      short_description: "",
      overview: "",
      banner_image: "/images/products/custom-solutions.jpg",
      cover_image: "/images/products/custom-solutions.jpg",
      galleryText: "/images/products/custom-solutions.jpg",
      features: [{ title: "", description: "", icon: "Sparkles" }],
      modules: [{ name: "", description: "", highlights: [] }],
      benefitsText: "",
      industriesText: "",
      technologiesText: "Next.js, React, Node.js, PostgreSQL",
      faqs: [],
      live_demo_url: "",
      pricing_label: "Custom Enterprise",
      version: "v1.0",
      is_featured: true,
      status: "published",
      sort_order: 10,
    };
  }
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category_id: p.category_id,
    tagline: p.tagline,
    short_description: p.short_description,
    overview: p.overview,
    banner_image: p.banner_image,
    cover_image: p.cover_image,
    galleryText: p.gallery.join("\n"),
    features: p.features.length ? p.features : [{ title: "", description: "", icon: "Sparkles" }],
    modules: p.modules.length ? p.modules : [{ name: "", description: "", highlights: [] }],
    benefitsText: p.benefits.join("\n"),
    industriesText: p.industries.join(", "),
    technologiesText: p.technologies.join(", "),
    faqs: p.faqs,
    live_demo_url: p.live_demo_url,
    pricing_label: p.pricing_label,
    version: p.version,
    is_featured: p.is_featured,
    status: p.status,
    sort_order: p.sort_order,
  };
}

export function ProductsManagerClient({
  initialProducts,
  categories,
  canDelete,
}: {
  initialProducts: Product[];
  categories: Category[];
  canDelete: boolean;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<DraftProduct | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const res = await fetch("/api/admin/products");
    if (res.ok) {
      const data = await res.json();
      setProducts(data.products);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);

    const payload = {
      name: editing.name,
      slug: editing.slug || slugify(editing.name),
      category_id: editing.category_id || null,
      tagline: editing.tagline,
      short_description: editing.short_description,
      overview: editing.overview,
      banner_image: editing.banner_image,
      cover_image: editing.cover_image,
      gallery: editing.galleryText.split("\n").map((s) => s.trim()).filter(Boolean),
      features: editing.features.filter((f) => f.title.trim()),
      modules: editing.modules.filter((m) => m.name.trim()),
      benefits: editing.benefitsText.split("\n").map((s) => s.trim()).filter(Boolean),
      industries: editing.industriesText.split(",").map((s) => s.trim()).filter(Boolean),
      technologies: editing.technologiesText.split(",").map((s) => s.trim()).filter(Boolean),
      faqs: editing.faqs.filter((f) => f.question.trim() && f.answer.trim()),
      live_demo_url: editing.live_demo_url,
      pricing_label: editing.pricing_label,
      version: editing.version,
      is_featured: editing.is_featured,
      status: editing.status,
      sort_order: Number(editing.sort_order) || 0,
    };

    try {
      const url = editing.id
        ? `/api/admin/products/${editing.id}`
        : "/api/admin/products";
      const method = editing.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save product");
      } else {
        await refresh();
        setEditing(null);
      }
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Delete "${name}" permanently?`)) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) refresh();
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500";
  const labelClass = "mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600";

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          {products.length} software products configured
        </p>
        <button
          type="button"
          onClick={() => setEditing(toDraft())}
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add New Product
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5">Product</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Featured</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-[#060e24]">
                        {p.cover_image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.cover_image} alt={p.name} className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-[#071029]">{p.name}</p>
                        <p className="font-mono text-[11px] text-slate-400">/products/{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-xs font-medium text-slate-600">
                    {p.category_name || "—"}
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        p.status === "published"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    {p.is_featured ? (
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/products/${p.slug}`}
                        target="_blank"
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                        title="View live"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setEditing(toDraft(p))}
                        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id, p.name)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-2xl font-extrabold text-[#071029]">
                {editing.id ? `Edit Product: ${editing.name}` : "Create Software Product"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Product Name *</label>
                <input
                  required
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      name: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>URL Slug *</label>
                <input
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Category</label>
                <select
                  value={editing.category_id ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category_id: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                  className={inputClass}
                >
                  <option value="">Uncategorized</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Version</label>
                <input
                  value={editing.version}
                  onChange={(e) => setEditing({ ...editing, version: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Pricing Label</label>
                <input
                  value={editing.pricing_label}
                  onChange={(e) => setEditing({ ...editing, pricing_label: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Tagline</label>
              <input
                value={editing.tagline}
                onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Short Description *</label>
              <textarea
                rows={2}
                required
                value={editing.short_description}
                onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Full Product Overview</label>
              <textarea
                rows={4}
                value={editing.overview}
                onChange={(e) => setEditing({ ...editing, overview: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ImageUploadInput
                label="Cover Image"
                value={editing.cover_image}
                onChange={(url) => setEditing({ ...editing, cover_image: url })}
              />
              <ImageUploadInput
                label="Banner Image"
                value={editing.banner_image}
                onChange={(url) => setEditing({ ...editing, banner_image: url })}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Live Demo URL</label>
                <input
                  value={editing.live_demo_url}
                  onChange={(e) => setEditing({ ...editing, live_demo_url: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Gallery Screenshot URLs (1 per line)</label>
                <textarea
                  rows={2}
                  value={editing.galleryText}
                  onChange={(e) => setEditing({ ...editing, galleryText: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Benefits (1 per line)</label>
                <textarea
                  rows={3}
                  value={editing.benefitsText}
                  onChange={(e) => setEditing({ ...editing, benefitsText: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Industries (comma separated)</label>
                  <input
                    value={editing.industriesText}
                    onChange={(e) => setEditing({ ...editing, industriesText: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Technologies (comma separated)</label>
                  <input
                    value={editing.technologiesText}
                    onChange={(e) => setEditing({ ...editing, technologiesText: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Dynamic Features Builder */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Key Features
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      features: [
                        ...editing.features,
                        { title: "", description: "", icon: "Sparkles" },
                      ],
                    })
                  }
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  + Add Feature
                </button>
              </div>
              {editing.features.map((feat, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-12">
                  <input
                    placeholder="Feature Title"
                    value={feat.title}
                    onChange={(e) => {
                      const next = [...editing.features];
                      next[i] = { ...feat, title: e.target.value };
                      setEditing({ ...editing, features: next });
                    }}
                    className={`${inputClass} sm:col-span-4`}
                  />
                  <input
                    placeholder="Description"
                    value={feat.description}
                    onChange={(e) => {
                      const next = [...editing.features];
                      next[i] = { ...feat, description: e.target.value };
                      setEditing({ ...editing, features: next });
                    }}
                    className={`${inputClass} sm:col-span-7`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        features: editing.features.filter((_, idx) => idx !== i),
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-2 text-xs text-rose-500 hover:bg-rose-50 sm:col-span-1"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={editing.is_featured}
                    onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                  />
                  Featured on Homepage
                </label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      status: e.target.value as "published" | "draft",
                    })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
                <input
                  type="number"
                  value={editing.sort_order}
                  onChange={(e) =>
                    setEditing({ ...editing, sort_order: Number(e.target.value) })
                  }
                  className="w-20 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  placeholder="Order"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-semibold text-white"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editing.id ? "Update Product" : "Create Product"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
