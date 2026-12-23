"use client";

import React, { useState } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import type { Category } from "@/lib/types";
import { slugify } from "@/lib/utils";

export function CategoriesClient({
  initialCategories,
  canDelete,
}: {
  initialCategories: Category[];
  canDelete: boolean;
}) {
  const [items, setItems] = useState<Category[]>(initialCategories);
  const [editing, setEditing] = useState<Partial<Category> | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/categories");
    if (res.ok) setItems((await res.json()).categories);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const url = editing.id
      ? `/api/admin/categories/${editing.id}`
      : "/api/admin/categories";
    const res = await fetch(url, {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editing.name || "",
        slug: editing.slug || slugify(editing.name || ""),
        type: editing.type || "product",
        description: editing.description || "",
        icon: editing.icon || "Layers",
        sort_order: Number(editing.sort_order) || 0,
      }),
    });
    setSaving(false);
    if (res.ok) {
      await refresh();
      setEditing(null);
    }
  }

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Delete category "${name}"?`)) return;
    if ((await fetch(`/api/admin/categories/${id}`, { method: "DELETE" })).ok) refresh();
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500";

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-600">{items.length} categories configured</p>
        <button
          type="button"
          onClick={() => setEditing({ name: "", slug: "", type: "product", description: "", icon: "Layers", sort_order: 0 })}
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Slug</th>
              <th className="px-6 py-3">Items</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/70">
                <td className="px-6 py-3.5 font-bold text-[#071029]">{c.name}</td>
                <td className="px-6 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                      c.type === "product"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {c.type}
                  </span>
                </td>
                <td className="px-6 py-3.5 font-mono text-xs text-slate-500">{c.slug}</td>
                <td className="px-6 py-3.5 text-xs font-semibold text-slate-700">{c.item_count ?? 0}</td>
                <td className="px-6 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setEditing(c)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  {canDelete && (
                    <button
                      type="button"
                      onClick={() => handleDelete(c.id, c.name)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-lg space-y-4 rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-xl font-bold text-[#071029]">
                {editing.id ? "Edit Category" : "New Category"}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-full bg-slate-100 p-2">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input required placeholder="Category Name" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} className={inputClass} />
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="slug" value={editing.slug || ""} onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })} className={inputClass} />
              <select value={editing.type || "product"} onChange={(e) => setEditing({ ...editing, type: e.target.value as "product" | "blog" })} className={inputClass}>
                <option value="product">Product Category</option>
                <option value="blog">Blog Category</option>
              </select>
            </div>
            <textarea rows={3} placeholder="Description" value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className={inputClass} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-semibold text-white">
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
