"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const TABS = [
  {
    id: "erp",
    label: "EduSphere ERP",
    kpi: "98.4%",
    kpiLabel: "Attendance Rate",
    revenue: "$482,900",
    growth: "+34.2%",
    bars: [42, 58, 52, 74, 68, 86, 94],
    status: "6 Campuses Synced",
  },
  {
    id: "hrms",
    label: "TalentPulse HR",
    kpi: "1,240",
    kpiLabel: "Active Employees",
    revenue: "14 min",
    growth: "-82% Time",
    bars: [55, 64, 72, 69, 82, 88, 91],
    status: "Payroll Ready",
  },
  {
    id: "music",
    label: "SoundBridge",
    kpi: "152",
    kpiLabel: "Global DSPs Live",
    revenue: "48.2M",
    growth: "+61.8%",
    bars: [36, 48, 63, 71, 80, 92, 98],
    status: "DDEX 4.3 Active",
  },
];

export function HeroDashboard() {
  const [activeId, setActiveId] = useState("erp");
  const active = TABS.find((t) => t.id === activeId) || TABS[0];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-8 -top-8 h-56 w-56 rounded-full bg-blue-600/35 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-10 -right-8 h-60 w-60 rounded-full bg-purple-600/35 blur-3xl animate-pulse-glow" />

      {/* Main Glass Dashboard Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="glass-dark relative overflow-hidden rounded-[28px] p-5 shadow-[0_35px_90px_-20px_rgba(4,9,26,0.9)] sm:p-6"
      >
        {/* Window top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              cloud.nexacore.io/live
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/25">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            99.98% Uptime
          </span>
        </div>

        {/* Interactive product tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5 rounded-2xl bg-white/[0.04] p-1.5 ring-1 ring-white/10">
          {TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-dash-tab"
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600/80 to-purple-600/80 shadow-md shadow-blue-600/25"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* KPI Row */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-medium">{active.kpiLabel}</span>
              <Activity className="h-3.5 w-3.5 text-cyan-400" />
            </div>
            <motion.p
              key={`${active.id}-kpi`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl"
            >
              {active.kpi}
            </motion.p>
            <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              {active.status}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-medium">Throughput / Impact</span>
              <TrendingUp className="h-3.5 w-3.5 text-purple-400" />
            </div>
            <motion.p
              key={`${active.id}-rev`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl"
            >
              {active.revenue}
            </motion.p>
            <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-cyan-300">
              <ArrowUpRight className="h-3 w-3" />
              {active.growth} this quarter
            </p>
          </div>
        </div>

        {/* Animated Bar Analytics */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-[#04091a]/60 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-200">
              Real-Time Platform Velocity
            </span>
            <span className="font-mono text-[10px] text-cyan-400">LIVE · 7D</span>
          </div>
          <div className="flex h-28 items-end gap-2.5">
            {active.bars.map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 via-cyan-400 to-purple-400 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                />
                <span className="font-mono text-[9px] text-slate-500">
                  {["M", "T", "W", "T", "F", "S", "S"][idx]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom mini status pills */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            SOC2 Ready
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
            <Globe2 className="h-3.5 w-3.5 text-cyan-400" />
            18+ Regions
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
            <Cpu className="h-3.5 w-3.5 text-purple-400" />
            API-First
          </span>
        </div>
      </motion.div>

      {/* Floating decorative badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-dark absolute -right-4 top-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl sm:flex"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
          <Layers className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-white">SEO Score 99/100</p>
          <p className="text-[10px] text-cyan-300">Dynamic Metadata Live</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="glass-dark absolute -left-5 bottom-16 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl sm:flex"
      >
        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
        <p className="text-[11px] font-semibold text-white">240+ Active Deployments</p>
      </motion.div>
    </div>
  );
}
