"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Globe,
  Loader2,
  Save,
  SearchCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { SeoEntityType, SeoMeta } from "@/lib/types";
import { analyzeSeo, cn } from "@/lib/utils";
import { ImageUploadInput } from "./ImageUploadInput";

interface SeoTargetItem {
  entity_type: SeoEntityType;
  entity_key: string;
  label: string;
  path: string;
}

export function SeoManagerClient({
  initialRecords,
  targets,
}: {
  initialRecords: SeoMeta[];
  targets: SeoTargetItem[];
}) {
  const [records, setRecords] = useState<SeoMeta[]>(initialRecords);
  const [activeTarget, setActiveTarget] = useState<SeoTargetItem>(targets[0]);
  const [filterType, setFilterType] = useState<string>("all");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const currentRecord = useMemo<SeoMeta>(() => {
    const found = records.find(
      (r) =>
        r.entity_type === activeTarget.entity_type &&
        r.entity_key === activeTarget.entity_key
    );
    return (
      found || {
        entity_type: activeTarget.entity_type,
        entity_key: activeTarget.entity_key,
        meta_title: `${activeTarget.label} | NexaCore`,
        meta_description: "",
        meta_keywords: "",
        canonical_url: activeTarget.path,
        og_title: "",
        og_description: "",
        og_image: "/images/products/custom-solutions.jpg",
        twitter_card: "summary_large_image",
        robots_index: true,
        robots_follow: true,
        focus_keyword: "",
        schema_markup: "",
      }
    );
  }, [records, activeTarget]);

  const [form, setForm] = useState<SeoMeta>(currentRecord);

  function selectTarget(t: SeoTargetItem) {
    setActiveTarget(t);
    setToast(null);
    const found = records.find(
      (r) => r.entity_type === t.entity_type && r.entity_key === t.entity_key
    );
    setForm(
      found || {
        entity_type: t.entity_type,
        entity_key: t.entity_key,
        meta_title: `${t.label} | NexaCore`,
        meta_description: "",
        meta_keywords: "",
        canonical_url: t.path,
        og_title: "",
        og_description: "",
        og_image: "/images/products/custom-solutions.jpg",
        twitter_card: "summary_large_image",
        robots_index: true,
        robots_follow: true,
        focus_keyword: "",
        schema_markup: "",
      }
    );
  }

  const filteredTargets = useMemo(() => {
    if (filterType === "all") return targets;
    return targets.filter((t) => t.entity_type === filterType);
  }, [targets, filterType]);

  const analysis = useMemo(() => analyzeSeo(form), [form]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "err", text: data.error || "Failed to save SEO metadata" });
      } else {
        setRecords((prev) => {
          const idx = prev.findIndex(
            (r) =>
              r.entity_type === data.seo.entity_type &&
              r.entity_key === data.seo.entity_key
          );
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = data.seo;
            return copy;
          }
          return [...prev, data.seo];
        });
        setToast({ type: "ok", text: "SEO metadata saved & live immediately!" });
      }
    } catch {
      setToast({ type: "err", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
  const labelClass =
    "mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-600";

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      {/* Left Sidebar: All Pages/Products/Blogs/Categories */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm xl:col-span-3">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {["all", "page", "product", "blog", "category"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition",
                filterType === t
                  ? "bg-[#071029] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="max-h-[68vh] space-y-1.5 overflow-y-auto pr-1">
          {filteredTargets.map((t) => {
            const active =
              t.entity_type === activeTarget.entity_type &&
              t.entity_key === activeTarget.entity_key;
            const rec = records.find(
              (r) => r.entity_type === t.entity_type && r.entity_key === t.entity_key
            );
            const score = rec ? analyzeSeo(rec).score : 0;
            return (
              <button
                key={`${t.entity_type}:${t.entity_key}`}
                type="button"
                onClick={() => selectTarget(t)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition",
                  active
                    ? "bg-blue-50 ring-1 ring-blue-200"
                    : "hover:bg-slate-50"
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#071029]">{t.label}</p>
                  <p className="truncate font-mono text-[10px] text-slate-400">
                    {t.entity_type} · {t.path}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                    score >= 70
                      ? "bg-emerald-100 text-emerald-700"
                      : score >= 40
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {score}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Editor */}
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm xl:col-span-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
              {activeTarget.entity_type}
            </span>
            <h2 className="mt-1 font-display text-lg font-extrabold text-[#071029]">
              {activeTarget.label}
            </h2>
            <p className="font-mono text-xs text-slate-500">{activeTarget.path}</p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save SEO
          </button>
        </div>

        {toast && (
          <div
            className={cn(
              "rounded-xl px-4 py-2.5 text-xs font-semibold",
              toast.type === "ok"
                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border border-rose-200 bg-rose-50 text-rose-700"
            )}
          >
            {toast.text}
          </div>
        )}

        <div>
          <label className={labelClass}>
            <span>Meta Title</span>
            <span className="font-mono text-[10px] text-slate-400">
              {form.meta_title.length}/65
            </span>
          </label>
          <input
            type="text"
            value={form.meta_title}
            onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
            className={inputClass}
            placeholder="Compelling SEO title (50-65 chars)"
          />
        </div>

        <div>
          <label className={labelClass}>
            <span>Meta Description</span>
            <span className="font-mono text-[10px] text-slate-400">
              {form.meta_description.length}/165
            </span>
          </label>
          <textarea
            rows={3}
            value={form.meta_description}
            onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
            className={inputClass}
            placeholder="Summarize page value clearly (120-160 chars)"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Focus Keyword</label>
            <input
              type="text"
              value={form.focus_keyword}
              onChange={(e) => setForm({ ...form, focus_keyword: e.target.value })}
              className={inputClass}
              placeholder="e.g. school erp software"
            />
          </div>
          <div>
            <label className={labelClass}>Canonical URL</label>
            <input
              type="text"
              value={form.canonical_url}
              onChange={(e) => setForm({ ...form, canonical_url: e.target.value })}
              className={inputClass}
              placeholder="/products/edusphere-erp"
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Meta Keywords (comma separated)</label>
          <input
            type="text"
            value={form.meta_keywords}
            onChange={(e) => setForm({ ...form, meta_keywords: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Open Graph & Social Card
          </p>
          <input
            type="text"
            value={form.og_title}
            onChange={(e) => setForm({ ...form, og_title: e.target.value })}
            className={inputClass}
            placeholder="OG Title (defaults to Meta Title)"
          />
          <textarea
            rows={2}
            value={form.og_description}
            onChange={(e) => setForm({ ...form, og_description: e.target.value })}
            className={inputClass}
            placeholder="OG Description (defaults to Meta Description)"
          />
          <ImageUploadInput
            label="OG Image"
            value={form.og_image}
            onChange={(url) => setForm({ ...form, og_image: url })}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <select
              value={form.twitter_card}
              onChange={(e) =>
                setForm({
                  ...form,
                  twitter_card: e.target.value as "summary" | "summary_large_image",
                })
              }
              className={inputClass}
            >
              <option value="summary_large_image">Large Image Card</option>
              <option value="summary">Summary Card</option>
            </select>
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.robots_index}
                onChange={(e) => setForm({ ...form, robots_index: e.target.checked })}
              />
              Index
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.robots_follow}
                onChange={(e) => setForm({ ...form, robots_follow: e.target.checked })}
              />
              Follow
            </label>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            <span>Custom JSON-LD Schema Markup</span>
            <span className="text-[10px] text-slate-400">Optional override</span>
          </label>
          <textarea
            rows={5}
            value={form.schema_markup}
            onChange={(e) => setForm({ ...form, schema_markup: e.target.value })}
            className={cn(inputClass, "font-mono text-xs")}
            placeholder='{"@context":"https://schema.org","@type":"SoftwareApplication",...}'
          />
        </div>
      </form>

      {/* Right Column: Live SERP Preview, Social Preview & Score */}
      <div className="space-y-5 xl:col-span-4">
        {/* SEO Score Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SearchCheck className="h-5 w-5 text-blue-600" />
              <h3 className="font-display text-base font-bold text-[#071029]">
                SEO Readiness Score
              </h3>
            </div>
            <span
              className={cn(
                "font-display text-2xl font-extrabold",
                analysis.score >= 70
                  ? "text-emerald-600"
                  : analysis.score >= 45
                  ? "text-amber-600"
                  : "text-rose-600"
              )}
            >
              {analysis.score}%
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 transition-all"
              style={{ width: `${analysis.score}%` }}
            />
          </div>
          <ul className="mt-4 space-y-2">
            {analysis.checks.map((c) => (
              <li key={c.label} className="flex items-start gap-2 text-xs">
                {c.passed ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300" />
                )}
                <div>
                  <p className={c.passed ? "font-medium text-slate-800" : "text-slate-500"}>
                    {c.label}
                  </p>
                  <p className="text-[10px] text-slate-400">{c.hint}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Google SERP Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Globe className="h-3.5 w-3.5 text-blue-600" />
            Google Search Preview
          </p>
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <p className="text-[11px] text-emerald-700 truncate">
              https://nexacore.io{form.canonical_url || activeTarget.path}
            </p>
            <p className="mt-0.5 text-base font-medium leading-snug text-blue-700 hover:underline">
              {form.meta_title || `${activeTarget.label} | NexaCore`}
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
              {form.meta_description || "Add a meta description to improve search click-through rate."}
            </p>
          </div>
        </div>

        {/* Social Card Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            Social / Open Graph Preview
          </p>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#060e24]">
              {form.og_image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.og_image}
                  alt="OG preview"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                nexacore.io
              </p>
              <p className="mt-0.5 line-clamp-1 text-sm font-bold text-[#071029]">
                {form.og_title || form.meta_title || activeTarget.label}
              </p>
              <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                {form.og_description || form.meta_description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
