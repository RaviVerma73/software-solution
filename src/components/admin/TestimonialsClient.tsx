"use client";

import React, { useState } from "react";
import { Loader2, Plus, Star, Trash2, X } from "lucide-react";
import type { Testimonial } from "@/lib/types";

export function TestimonialsClient({
  initialItems,
  canDelete,
}: {
  initialItems: Testimonial[];
  canDelete: boolean;
}) {
  const [items, setItems] = useState<Testimonial[]>(initialItems);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/testimonials");
    if (res.ok) setItems((await res.json()).testimonials);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await fetch(
      editing.id ? `/api/admin/testimonials/${editing.id}` : "/api/admin/testimonials",
      {
        method: editing.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editing.name || "",
          role: editing.role || "",
          company: editing.company || "",
          quote: editing.quote || "",
          rating: Number(editing.rating) || 5,
          product_name: editing.product_name || "",
          is_featured: true,
          status: editing.status || "published",
        }),
      }
    );
    setSaving(false);
    if (res.ok) {
      await refresh();
      setEditing(null);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete testimonial?")) return;
    if ((await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" })).ok) refresh();
  }

  const inputClass = "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500";

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-600">{items.length} testimonials</p>
        <button type="button" onClick={() => setEditing({ rating: 5, status: "published" })} className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white">
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <div key={t.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => setEditing(t)} className="text-xs font-semibold text-blue-600 hover:underline">Edit</button>
                {canDelete && (
                  <button type="button" onClick={() => handleDelete(t.id)} className="ml-2 text-rose-500 hover:text-rose-700"><Trash2 className="h-3.5 w-3.5" /></button>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">“{t.quote}”</p>
            <p className="mt-4 text-sm font-bold text-[#071029]">{t.name}</p>
            <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-lg space-y-4 rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-xl font-bold">{editing.id ? "Edit" : "New"} Testimonial</h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-full bg-slate-100 p-2"><X className="h-4 w-4" /></button>
            </div>
            <input required placeholder="Client Name" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className={inputClass} />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Role / Title" value={editing.role || ""} onChange={(e) => setEditing({ ...editing, role: e.target.value })} className={inputClass} />
              <input placeholder="Company" value={editing.company || ""} onChange={(e) => setEditing({ ...editing, company: e.target.value })} className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Product Name" value={editing.product_name || ""} onChange={(e) => setEditing({ ...editing, product_name: e.target.value })} className={inputClass} />
              <select value={editing.rating || 5} onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })} className={inputClass}>
                {[5, 4, 3].map((r) => <option key={r} value={r}>{r} Stars</option>)}
              </select>
            </div>
            <textarea required rows={4} placeholder="Client quote..." value={editing.quote || ""} onChange={(e) => setEditing({ ...editing, quote: e.target.value })} className={inputClass} />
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
