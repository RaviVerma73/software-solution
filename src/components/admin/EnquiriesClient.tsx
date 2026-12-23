"use client";

import React, { useState } from "react";
import { Mail, Phone, Trash2 } from "lucide-react";
import type { Enquiry } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function EnquiriesClient({
  initialEnquiries,
  canDelete,
}: {
  initialEnquiries: Enquiry[];
  canDelete: boolean;
}) {
  const [items, setItems] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? items : items.filter((e) => e.status === filter);

  async function updateStatus(id: number, status: Enquiry["status"]) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this enquiry?")) return;
    if ((await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" })).ok) {
      setItems((prev) => prev.filter((e) => e.id !== id));
    }
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2">
        {["all", "new", "contacted", "qualified", "closed"].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
              filter === st
                ? "bg-[#071029] text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {st} ({st === "all" ? items.length : items.filter((e) => e.status === st).length})
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((e) => (
          <div key={e.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-[#071029]">{e.name}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                    {e.type}
                  </span>
                  {e.product_name && (
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                      {e.product_name}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{e.company}</span>
                  <a href={`mailto:${e.email}`} className="flex items-center gap-1 hover:text-blue-600">
                    <Mail className="h-3.5 w-3.5" /> {e.email}
                  </a>
                  {e.phone && (
                    <a href={`tel:${e.phone}`} className="flex items-center gap-1 hover:text-blue-600">
                      <Phone className="h-3.5 w-3.5" /> {e.phone}
                    </a>
                  )}
                  <span>{formatDate(e.created_at)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={e.status}
                  onChange={(ev) => updateStatus(e.id, ev.target.value as Enquiry["status"])}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold capitalize"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="closed">Closed</option>
                </select>
                {canDelete && (
                  <button type="button" onClick={() => handleDelete(e.id)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {e.subject && <p className="mt-3 text-sm font-semibold text-slate-800">{e.subject}</p>}
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.message}</p>
            <p className="mt-3 font-mono text-[10px] text-slate-400">Source: {e.source_page}</p>
          </div>
        ))}
        {!filtered.length && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            No enquiries match this filter.
          </div>
        )}
      </div>
    </>
  );
}
