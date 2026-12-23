"use client";

import React, { useState } from "react";
import { Loader2, Plus, Trash2, X } from "lucide-react";
import type { FAQ } from "@/lib/types";

export function FaqsClient({
  initialItems,
  canDelete,
}: {
  initialItems: FAQ[];
  canDelete: boolean;
}) {
  const [items, setItems] = useState<FAQ[]>(initialItems);
  const [editing, setEditing] = useState<Partial<FAQ> | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/faqs");
    if (res.ok) setItems((await res.json()).faqs);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const res = await fetch(editing.id ? `/api/admin/faqs/${editing.id}` : "/api/admin/faqs", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: editing.question || "",
        answer: editing.answer || "",
        category: editing.category || "General",
        sort_order: Number(editing.sort_order) || 0,
        status: editing.status || "published",
      }),
    });
    setSaving(false);
    if (res.ok) {
      await refresh();
      setEditing(null);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete FAQ?")) return;
    if ((await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" })).ok) refresh();
  }

  const inputClass = "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500";

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-slate-600">{items.length} FAQs</p>
        <button type="button" onClick={() => setEditing({ category: "General", status: "published", sort_order: items.length + 1 })} className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white">
          <Plus className="h-4 w-4" />
          Add FAQ
        </button>
      </div>

      <div className="space-y-3">
        {items.map((f) => (
          <div key={f.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-blue-700">{f.category}</span>
                <h3 className="mt-2 font-display text-base font-bold text-[#071029]">{f.question}</h3>
                <p className="mt-1 text-sm text-slate-600">{f.answer}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => setEditing(f)} className="text-xs font-semibold text-blue-600 hover:underline">Edit</button>
                {canDelete && (
                  <button type="button" onClick={() => handleDelete(f.id)} className="text-rose-500 hover:text-rose-700"><Trash2 className="h-4 w-4" /></button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-lg space-y-4 rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-xl font-bold">{editing.id ? "Edit" : "New"} FAQ</h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-full bg-slate-100 p-2"><X className="h-4 w-4" /></button>
            </div>
            <input required placeholder="Question" value={editing.question || ""} onChange={(e) => setEditing({ ...editing, question: e.target.value })} className={inputClass} />
            <textarea required rows={4} placeholder="Answer" value={editing.answer || ""} onChange={(e) => setEditing({ ...editing, answer: e.target.value })} className={inputClass} />
            <input placeholder="Category" value={editing.category || ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputClass} />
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
