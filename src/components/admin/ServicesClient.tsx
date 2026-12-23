"use client";

import React, { useState } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import type { Service } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { ImageUploadInput } from "./ImageUploadInput";

export function ServicesClient({
  initialServices,
  canDelete,
}: {
  initialServices: Service[];
  canDelete: boolean;
}) {
  const [items, setItems] = useState<Service[]>(initialServices);
  const [editing, setEditing] = useState<{
    id?: number;
    title: string;
    slug: string;
    short_description: string;
    description: string;
    icon: string;
    featuresText: string;
    deliverablesText: string;
    image: string;
    status: "published" | "draft";
    sort_order: number;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/services");
    if (res.ok) setItems((await res.json()).services);
  }

  function openEdit(s?: Service) {
    if (!s) {
      setEditing({
        title: "",
        slug: "",
        short_description: "",
        description: "",
        icon: "Code2",
        featuresText: "",
        deliverablesText: "",
        image: "/images/products/custom-solutions.jpg",
        status: "published",
        sort_order: items.length + 1,
      });
    } else {
      setEditing({
        id: s.id,
        title: s.title,
        slug: s.slug,
        short_description: s.short_description,
        description: s.description,
        icon: s.icon,
        featuresText: s.features.join("\n"),
        deliverablesText: s.deliverables.join(", "),
        image: s.image,
        status: s.status,
        sort_order: s.sort_order,
      });
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await fetch(editing.id ? `/api/admin/services/${editing.id}` : "/api/admin/services", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editing.title,
        slug: editing.slug || slugify(editing.title),
        short_description: editing.short_description,
        description: editing.description,
        icon: editing.icon,
        features: editing.featuresText.split("\n").map((x) => x.trim()).filter(Boolean),
        deliverables: editing.deliverablesText.split(",").map((x) => x.trim()).filter(Boolean),
        image: editing.image,
        status: editing.status,
        sort_order: Number(editing.sort_order) || 0,
      }),
    });
    setSaving(false);
    if (res.ok) {
      await refresh();
      setEditing(null);
    }
  }

  async function handleDelete(id: number, title: string) {
    if (!confirm(`Delete service "${title}"?`)) return;
    if ((await fetch(`/api/admin/services/${id}`, { method: "DELETE" })).ok) refresh();
  }

  const inputClass = "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500";

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-600">{items.length} services listed</p>
        <button type="button" onClick={() => openEdit()} className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white">
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                {s.status}
              </span>
              <div className="flex gap-1">
                <button type="button" onClick={() => openEdit(s)} className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button>
                {canDelete && (
                  <button type="button" onClick={() => handleDelete(s.id, s.title)} className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                )}
              </div>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-[#071029]">{s.title}</h3>
            <p className="mt-1.5 line-clamp-3 text-xs text-slate-600">{s.short_description}</p>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-xl font-bold text-[#071029]">
                {editing.id ? "Edit Service" : "Add Service"}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-full bg-slate-100 p-2"><X className="h-4 w-4" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input required placeholder="Service Title" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} className={inputClass} />
              <input placeholder="Icon name (e.g. Code2, Globe)" value={editing.icon} onChange={(e) => setEditing({ ...editing, icon: e.target.value })} className={inputClass} />
            </div>
            <textarea required rows={2} placeholder="Short Description" value={editing.short_description} onChange={(e) => setEditing({ ...editing, short_description: e.target.value })} className={inputClass} />
            <textarea rows={4} placeholder="Full Description" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className={inputClass} />
            <ImageUploadInput label="Service Image" value={editing.image} onChange={(url) => setEditing({ ...editing, image: url })} />
            <textarea rows={3} placeholder="Features (1 per line)" value={editing.featuresText} onChange={(e) => setEditing({ ...editing, featuresText: e.target.value })} className={inputClass} />
            <input placeholder="Deliverables (comma separated)" value={editing.deliverablesText} onChange={(e) => setEditing({ ...editing, deliverablesText: e.target.value })} className={inputClass} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-semibold text-white">
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
