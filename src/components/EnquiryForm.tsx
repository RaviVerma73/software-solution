"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  type?: "contact" | "demo" | "product";
  productId?: number | null;
  productName?: string;
  sourcePage?: string;
  submitLabel?: string;
  dark?: boolean;
  onSuccess?: () => void;
}

export function EnquiryForm({
  type = "contact",
  productId = null,
  productName = "",
  sourcePage = "/",
  submitLabel,
  dark = false,
  onSuccess,
}: EnquiryFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: productName ? `Demo / Enquiry for ${productName}` : "",
    message: "",
    website: "", // honeypot
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const inputClass = cn(
    "w-full rounded-xl border px-4 py-3 text-sm outline-none transition",
    dark
      ? "border-white/15 bg-white/8 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white/12"
      : "border-slate-200 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
  );

  const labelClass = cn(
    "mb-1.5 block text-xs font-semibold uppercase tracking-wider",
    dark ? "text-slate-300" : "text-slate-600"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/public/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          product_id: productId,
          product_name: productName,
          source_page: sourcePage,
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
        setForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          subject: "",
          message: "",
          website: "",
        });
        onSuccess?.();
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-2xl border p-8 text-center",
          dark
            ? "border-emerald-400/25 bg-emerald-500/10 text-white"
            : "border-emerald-200 bg-emerald-50/80 text-slate-900"
        )}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold">Request Received!</h3>
        <p className={cn("mt-2 text-sm", dark ? "text-slate-300" : "text-slate-600")}>
          Thank you for reaching out{productName ? ` about ${productName}` : ""}. Our
          solutions team will contact you within 2 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 text-sm font-semibold text-blue-500 underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            type="text"
            required
            placeholder="Alex Morgan"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Work Email *</label>
          <input
            type="email"
            required
            placeholder="alex@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Phone / WhatsApp</label>
          <input
            type="tel"
            placeholder="+1 (415) 000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Company / Organization</label>
          <input
            type="text"
            placeholder="Acme Enterprises"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      {!productName && (
        <div>
          <label className={labelClass}>Subject</label>
          <input
            type="text"
            placeholder="How can we help you?"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label className={labelClass}>Project Details / Requirements *</label>
        <textarea
          rows={4}
          required
          placeholder="Tell us about your team size, timeline, or desired software features..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={cn(inputClass, "resize-none")}
        />
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-500">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {submitLabel || (type === "demo" ? "Schedule Free Live Demo" : "Send Enquiry")}
          </>
        )}
      </button>
    </form>
  );
}
