"use client";

import React, { useState } from "react";
import { Loader2, Save } from "lucide-react";
import type { AboutContent, HomeContent } from "@/lib/types";
import { ImageUploadInput } from "./ImageUploadInput";

export function ContentClient({
  initialHome,
  initialAbout,
  isAdmin,
}: {
  initialHome: HomeContent;
  initialAbout: AboutContent;
  isAdmin: boolean;
}) {
  const [home, setHome] = useState<HomeContent>(initialHome);
  const [about, setAbout] = useState<AboutContent>(initialAbout);
  const [saving, setSaving] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function saveKey(key: "home_content" | "about_content", value: unknown) {
    setSaving(key);
    setMsg(null);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    setSaving(null);
    setMsg(res.ok ? "Saved successfully and live on the website!" : "Admin privileges required to save settings.");
  }

  const inputClass = "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500";
  const labelClass = "mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600";

  return (
    <div className="space-y-8">
      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
          {msg}
        </div>
      )}

      {/* Home Page Content */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-display text-xl font-bold text-[#071029]">Homepage Hero & CTA</h2>
          {isAdmin && (
            <button
              type="button"
              disabled={saving === "home_content"}
              onClick={() => saveKey("home_content", home)}
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold text-white"
            >
              {saving === "home_content" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Homepage
            </button>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Hero Badge</label>
            <input value={home.heroBadge} onChange={(e) => setHome({ ...home, heroBadge: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Hero Heading</label>
            <input value={home.heroHeading} onChange={(e) => setHome({ ...home, heroHeading: e.target.value })} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Hero Subtitle</label>
          <textarea rows={3} value={home.heroSubtitle} onChange={(e) => setHome({ ...home, heroSubtitle: e.target.value })} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Primary CTA Label</label>
            <input value={home.heroPrimaryCtaLabel} onChange={(e) => setHome({ ...home, heroPrimaryCtaLabel: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Secondary CTA Label</label>
            <input value={home.heroSecondaryCtaLabel} onChange={(e) => setHome({ ...home, heroSecondaryCtaLabel: e.target.value })} className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Bottom CTA Title</label>
            <input value={home.ctaBanner.title} onChange={(e) => setHome({ ...home, ctaBanner: { ...home.ctaBanner, title: e.target.value } })} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Bottom CTA Subtitle</label>
            <input value={home.ctaBanner.subtitle} onChange={(e) => setHome({ ...home, ctaBanner: { ...home.ctaBanner, subtitle: e.target.value } })} className={inputClass} />
          </div>
        </div>
      </section>

      {/* About Us Content */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-display text-xl font-bold text-[#071029]">About Us Content & Visuals</h2>
          {isAdmin && (
            <button
              type="button"
              disabled={saving === "about_content"}
              onClick={() => saveKey("about_content", about)}
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold text-white"
            >
              {saving === "about_content" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save About Page
            </button>
          )}
        </div>
        <div>
          <label className={labelClass}>About Hero Title</label>
          <input value={about.heroTitle} onChange={(e) => setAbout({ ...about, heroTitle: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Company Introduction</label>
          <textarea rows={3} value={about.intro} onChange={(e) => setAbout({ ...about, intro: e.target.value })} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Mission Statement</label>
            <textarea rows={3} value={about.mission} onChange={(e) => setAbout({ ...about, mission: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Vision Statement</label>
            <textarea rows={3} value={about.vision} onChange={(e) => setAbout({ ...about, vision: e.target.value })} className={inputClass} />
          </div>
        </div>
        <ImageUploadInput
          label="About Banner Image"
          value={about.bannerImage}
          onChange={(url) => setAbout({ ...about, bannerImage: url })}
        />
      </section>
    </div>
  );
}
