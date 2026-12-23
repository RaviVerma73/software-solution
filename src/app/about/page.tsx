import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Eye, Sparkles, Target } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { DynamicIcon } from "@/components/DynamicIcon";
import { AnimatedCounter, Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { getSiteSettingsBundle } from "@/lib/repository";
import { buildBreadcrumbSchema, buildDynamicMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return buildDynamicMetadata("page", "about", {
    title: "About NexaCore | Enterprise Software Engineering",
    description:
      "Learn about NexaCore's mission, vision, journey, and engineering leadership powering enterprise software across the globe.",
    path: "/about",
  });
}

export default function AboutPage() {
  const { about_content, home_content, company_info } = getSiteSettingsBundle();

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      {/* Hero */}
      <section className="bg-navy-hero relative overflow-hidden pb-20 pt-32 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                About {company_info.name}
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                {about_content.heroTitle}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {about_content.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/18"
                >
                  Work With Us
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="glass-dark relative aspect-[16/10] overflow-hidden rounded-3xl p-2 shadow-2xl">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={about_content.bannerImage || "/images/products/custom-solutions.jpg"}
                    alt={`${company_info.name} engineering architecture`}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-5 rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl lg:grid-cols-4">
            {home_content.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-extrabold">
                  <AnimatedCounter value={s.value} suffix={s.suffix} className="text-gradient-hero" />
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro + Mission & Vision */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              Our Story
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#071029] sm:text-4xl">
              Craft, Clarity & Long-Term Partnership
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {about_content.intro}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/90 to-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#071029]">Our Mission</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {about_content.mission}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50/90 to-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-purple-500/25">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#071029]">Our Vision</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {about_content.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company Journey */}
      <section className="bg-slate-50/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <Compass className="h-3.5 w-3.5" />
              Company Journey
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#071029]">
              Milestones That Shaped Us
            </h2>
          </Reveal>

          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-500 md:left-1/2" />
            <div className="space-y-8">
              {about_content.journey.map((step, idx) => (
                <Reveal
                  key={step.year}
                  delay={idx * 0.05}
                  className={`relative flex flex-col pl-14 md:w-1/2 md:pl-0 ${
                    idx % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                  }`}
                >
                  <span
                    className={`absolute left-3 top-2 h-5 w-5 rounded-full border-4 border-white bg-gradient-to-br from-blue-600 to-purple-600 shadow-md md:top-2 ${
                      idx % 2 === 0 ? "md:left-auto md:-right-2.5" : "md:-left-2.5"
                    }`}
                  />
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <span className="font-mono text-sm font-bold text-blue-600">{step.year}</span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#071029]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-[#071029]">
              Core Values & Engineering Culture
            </h2>
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about_content.values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="card-hover-glow h-full rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                    <DynamicIcon name={v.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#071029]">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#04091a] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Leadership Team
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white">
              Meet the People Behind the Platform
            </h2>
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about_content.team.map((member) => {
              const initials = member.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("");
              return (
                <StaggerItem key={member.name}>
                  <div className="glass-dark flex h-full flex-col rounded-3xl p-6 text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 font-display text-2xl font-extrabold text-white shadow-xl shadow-blue-600/30">
                      {initials}
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      {member.role}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                      {member.bio}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </PublicShell>
  );
}
