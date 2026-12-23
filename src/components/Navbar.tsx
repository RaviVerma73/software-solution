"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Layers, Menu, X } from "lucide-react";
import type { CompanyInfo, NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Navbar({
  company,
  navigation,
}: {
  company: CompanyInfo;
  navigation: NavItem[];
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkTop =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/services" ||
    pathname.startsWith("/products");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useLightText = isDarkTop && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-900/10 bg-white/88 py-3 shadow-[0_10px_35px_-18px_rgba(4,9,26,0.22)] backdrop-blur-xl"
          : isDarkTop
          ? "bg-transparent py-5"
          : "border-b border-slate-900/6 bg-white/92 py-4 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 shadow-lg shadow-blue-600/30 transition-transform duration-300 group-hover:scale-105">
            <Layers className="h-5 w-5 text-white" />
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-xl font-extrabold tracking-tight transition-colors",
                useLightText ? "text-white" : "text-[#071029]"
              )}
            >
              {company.logoText}
              <span className="text-gradient-brand">{company.logoAccent}</span>
            </span>
            <span
              className={cn(
                "mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em]",
                useLightText ? "text-slate-300/80" : "text-slate-500"
              )}
            >
              Software Labs
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  useLightText
                    ? active
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                    : active
                    ? "text-blue-700"
                    : "text-slate-700 hover:text-blue-700"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className={cn(
                      "absolute inset-0 -z-10 rounded-full",
                      useLightText
                        ? "bg-white/12 ring-1 ring-white/15"
                        : "bg-blue-50 ring-1 ring-blue-100"
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              useLightText
                ? "text-slate-200 hover:bg-white/10 hover:text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            Admin
          </Link>
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
          >
            Get Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors lg:hidden",
            useLightText
              ? "bg-white/10 text-white hover:bg-white/20"
              : "bg-slate-100 text-slate-900 hover:bg-slate-200"
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              {navigation.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                <Link
                  href="/admin"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700"
                >
                  Admin Panel
                </Link>
                <Link
                  href="/contact"
                  className="btn-primary flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                >
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
