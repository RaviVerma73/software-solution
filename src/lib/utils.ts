import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { SeoMeta } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

export function estimateReadingTime(content: string): number {
  const words = content
    .replace(/[#*_`>[\]()-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function sanitizePlainText(input: string, maxLength = 5000): string {
  return input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\u0000/g, "")
    .trim()
    .slice(0, maxLength);
}

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/+$/, "");
  return "http://localhost:3000";
}

export function absoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return getSiteUrl();
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = getSiteUrl();
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${normalized}`;
}

export interface SeoCheckResult {
  score: number;
  checks: { label: string; passed: boolean; hint: string }[];
}

export function analyzeSeo(meta: Partial<SeoMeta>): SeoCheckResult {
  const title = (meta.meta_title || "").trim();
  const desc = (meta.meta_description || "").trim();
  const kw = (meta.focus_keyword || "").trim().toLowerCase();
  const ogImg = (meta.og_image || "").trim();
  const canonical = (meta.canonical_url || "").trim();
  const schema = (meta.schema_markup || "").trim();

  let schemaValid = false;
  if (schema) {
    try {
      JSON.parse(schema);
      schemaValid = true;
    } catch {
      schemaValid = false;
    }
  }

  const checks = [
    {
      label: "Meta title length (30–65 chars)",
      passed: title.length >= 30 && title.length <= 65,
      hint: `Current length: ${title.length} chars`,
    },
    {
      label: "Meta description length (110–165 chars)",
      passed: desc.length >= 110 && desc.length <= 165,
      hint: `Current length: ${desc.length} chars`,
    },
    {
      label: "Focus keyword set & in title",
      passed: Boolean(kw) && title.toLowerCase().includes(kw),
      hint: kw ? (title.toLowerCase().includes(kw) ? `Found "${kw}"` : `Add "${kw}" to title`) : "Add a focus keyword",
    },
    {
      label: "Focus keyword in description",
      passed: Boolean(kw) && desc.toLowerCase().includes(kw),
      hint: kw ? (desc.toLowerCase().includes(kw) ? `Found "${kw}"` : `Add "${kw}" to description`) : "Add a focus keyword",
    },
    {
      label: "Open Graph image configured",
      passed: ogImg.length > 0,
      hint: ogImg ? "OG image set" : "Add social preview image",
    },
    {
      label: "Canonical URL specified",
      passed: canonical.length > 0,
      hint: canonical ? "Canonical URL set" : "Set canonical URL",
    },
    {
      label: "Valid JSON-LD schema markup",
      passed: schema ? schemaValid : false,
      hint: schema ? (schemaValid ? "Valid JSON-LD" : "Invalid JSON syntax") : "Optional custom JSON-LD",
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);
  return { score, checks };
}
