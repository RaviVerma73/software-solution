"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ExternalLink, MessageSquare } from "lucide-react";
import type { Product } from "@/lib/types";
import { TiltCard } from "./MotionPrimitives";

export function ProductCard({
  product,
  onEnquire,
  dark = false,
}: {
  product: Product;
  onEnquire?: (product: Product) => void;
  dark?: boolean;
}) {
  const imageSrc = product.cover_image || "/images/products/custom-solutions.jpg";

  return (
    <TiltCard>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-3xl border transition-all duration-300 ${
          dark
            ? "border-white/10 bg-white/[0.045] hover:border-cyan-400/40 hover:bg-white/[0.075]"
            : "border-slate-200/85 bg-white shadow-[0_14px_45px_-28px_rgba(15,23,42,0.28)] hover:border-blue-500/35 hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.25)]"
        }`}
      >
        {/* Image Header */}
        <Link href={`/products/${product.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-[#060e24]">
          <Image
            src={imageSrc}
            alt={`${product.name} — ${product.tagline || product.category_name || "Enterprise software"}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04091a]/80 via-[#04091a]/10 to-transparent" />

          {product.category_name && (
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#04091a]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-md">
              {product.category_name}
            </span>
          )}

          <span className="absolute bottom-3.5 right-4 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
            {product.version}
          </span>
        </Link>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-2">
            <Link href={`/products/${product.slug}`}>
              <h3
                className={`font-display text-xl font-bold tracking-tight transition-colors group-hover:text-blue-500 ${
                  dark ? "text-white" : "text-[#071029]"
                }`}
              >
                {product.name}
              </h3>
            </Link>
          </div>

          <p
            className={`mt-2.5 line-clamp-3 text-sm leading-relaxed ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {product.short_description}
          </p>

          {/* Key Features preview */}
          {product.features.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {product.features.slice(0, 3).map((feat) => (
                <li
                  key={feat.title}
                  className={`flex items-center gap-2 text-xs font-medium ${
                    dark ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                  <span className="truncate">{feat.title}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
            <Link
              href={`/products/${product.slug}`}
              className="btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            {product.live_demo_url && (
              <a
                href={product.live_demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  dark
                    ? "border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}

            {onEnquire ? (
              <button
                type="button"
                onClick={() => onEnquire(product)}
                className={`inline-flex items-center justify-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  dark
                    ? "border-purple-400/30 bg-purple-500/15 text-purple-200 hover:bg-purple-500/25"
                    : "border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Enquiry
              </button>
            ) : (
              <Link
                href={`/products/${product.slug}#request-demo`}
                className={`inline-flex items-center justify-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  dark
                    ? "border-purple-400/30 bg-purple-500/15 text-purple-200 hover:bg-purple-500/25"
                    : "border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Enquiry
              </Link>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
