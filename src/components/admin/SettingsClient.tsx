"use client";

import React, { useState } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import type { CompanyInfo, FooterConfig, NavItem, SocialLink } from "@/lib/types";

export function SettingsClient({
  initialCompany,
  initialNav,
  initialFooter,
  initialSocial,
  isAdmin,
}: {
  initialCompany: CompanyInfo;
  initialNav: NavItem[];
  initialFooter: FooterConfig;
  initialSocial: SocialLink[];
  isAdmin: boolean;
}) {
  const [company, setCompany] = useState(initialCompany);
  const [nav, setNav] = useState(initialNav);
  const [footer, setFooter] = useState(initialFooter);
  const [social, setSocial] = useState(initialSocial);
  const [saving, setSaving] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function save(key: string, value: unknown) {
    setSaving(key);
    setMsg(null);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    setSaving(null);
    setMsg(res.ok ? `Saved "${key}" successfully!` : "Admin privileges required.");
  }

  const inputClass = "w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500";
  const labelClass = "mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600";

  return (
    <div className="space-y-8">
      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
          {msg}
        </div>
      )}

      {/* Company Info */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-display text-lg font-bold">Company Information & Contact</h2>
          {isAdmin && (
            <button type="button" onClick={() => save("company_info", company)} disabled={saving === "company_info"} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white">
              {saving === "company_info" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save Company
            </button>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div><label className={labelClass}>Brand Name</label><input value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Email</label><input value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Phone</label><input value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>WhatsApp Number</label><input value={company.whatsapp} onChange={(e) => setCompany({ ...company, whatsapp: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>City</label><input value={company.city} onChange={(e) => setCompany({ ...company, city: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Country</label><input value={company.country} onChange={(e) => setCompany({ ...company, country: e.target.value })} className={inputClass} /></div>
        </div>
        <div><label className={labelClass}>Street Address</label><input value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} className={inputClass} /></div>
        <div><label className={labelClass}>Google Maps Embed URL</label><input value={company.mapEmbedUrl} onChange={(e) => setCompany({ ...company, mapEmbedUrl: e.target.value })} className={inputClass} /></div>
      </section>

      {/* Navigation Menu */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-display text-lg font-bold">Header Navigation Menu</h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => setNav([...nav, { label: "New Link", href: "/" }])} className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold">
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
            {isAdmin && (
              <button type="button" onClick={() => save("navigation", nav)} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white">
                <Save className="h-3.5 w-3.5" /> Save Nav
              </button>
            )}
          </div>
        </div>
        <div className="space-y-2.5">
          {nav.map((item, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-12">
              <input value={item.label} onChange={(e) => { const n = [...nav]; n[i] = { ...item, label: e.target.value }; setNav(n); }} className={`${inputClass} sm:col-span-5`} placeholder="Label" />
              <input value={item.href} onChange={(e) => { const n = [...nav]; n[i] = { ...item, href: e.target.value }; setNav(n); }} className={`${inputClass} sm:col-span-6`} placeholder="/path" />
              <button type="button" onClick={() => setNav(nav.filter((_, idx) => idx !== i))} className="flex items-center justify-center rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50 sm:col-span-1"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </section>

      {/* Social Links */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-display text-lg font-bold">Social Media Links</h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => setSocial([...social, { platform: "Instagram", url: "https://", handle: "" }])} className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold">
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
            {isAdmin && (
              <button type="button" onClick={() => save("social_links", social)} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white">
                <Save className="h-3.5 w-3.5" /> Save Social
              </button>
            )}
          </div>
        </div>
        <div className="space-y-2.5">
          {social.map((item, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-12">
              <input value={item.platform} onChange={(e) => { const s = [...social]; s[i] = { ...item, platform: e.target.value }; setSocial(s); }} className={`${inputClass} sm:col-span-3`} />
              <input value={item.url} onChange={(e) => { const s = [...social]; s[i] = { ...item, url: e.target.value }; setSocial(s); }} className={`${inputClass} sm:col-span-8`} />
              <button type="button" onClick={() => setSocial(social.filter((_, idx) => idx !== i))} className="flex items-center justify-center rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50 sm:col-span-1"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Content */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-display text-lg font-bold">Footer Content</h2>
          {isAdmin && (
            <button type="button" onClick={() => save("footer", footer)} className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white">
              <Save className="h-3.5 w-3.5" /> Save Footer
            </button>
          )}
        </div>
        <div><label className={labelClass}>Footer Description</label><textarea rows={2} value={footer.description} onChange={(e) => setFooter({ ...footer, description: e.target.value })} className={inputClass} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className={labelClass}>CTA Heading</label><input value={footer.ctaHeading} onChange={(e) => setFooter({ ...footer, ctaHeading: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Copyright ({`{year}`} supported)</label><input value={footer.copyright} onChange={(e) => setFooter({ ...footer, copyright: e.target.value })} className={inputClass} /></div>
        </div>
      </section>
    </div>
  );
}
