import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { HeroDashboard } from "@/components/HeroDashboard";
import { ProductCard } from "@/components/ProductCard";
import { DynamicIcon } from "@/components/DynamicIcon";
import {
  AnimatedCounter,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  getSiteSettingsBundle,
  listBlogs,
  listProducts,
  listServices,
  listTestimonials,
} from "@/lib/repository";
import { buildDynamicMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return buildDynamicMetadata("page", "home", {
    title: "NexaCore | Transforming Ideas Into Powerful Digital Solutions",
    description:
      "Enterprise software solutions company building School ERP, HRMS, Music Distribution, CRM, Billing & Inventory software, and custom digital products.",
    path: "/",
  });
}

export default function HomePage() {
  const { home_content, company_info } = getSiteSettingsBundle();
  const featuredProducts = listProducts({ publishedOnly: true, featuredOnly: true, limit: 6 });
  const services = listServices(true).slice(0, 6);
  const testimonials = listTestimonials(true).slice(0, 6);
  const latestBlogs = listBlogs({ publishedOnly: true, limit: 3 });

  return (
    <PublicShell>
      {/* ===================== HERO SECTION ===================== */}
      <section className="bg-navy-hero relative overflow-hidden pt-32 pb-20 lg:pt-36 lg:pb-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600/20 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-300 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  {home_content.heroBadge}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.55rem]">
                  Transforming Ideas Into{" "}
                  <span className="text-gradient-hero">Powerful Digital Solutions</span>
                </h1>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {home_content.heroSubtitle}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={home_content.heroPrimaryCtaHref}
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                  >
                    {home_content.heroPrimaryCtaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={home_content.heroSecondaryCtaHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/14"
                  >
                    {home_content.heroSecondaryCtaLabel}
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Cloud & On-Premise Ready
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Dynamic Admin & SEO Engine
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Dedicated Enterprise SLA
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Dashboard Illustration */}
            <div className="lg:col-span-6">
              <HeroDashboard />
            </div>
          </div>

          {/* Stats Strip */}
          <Reveal delay={0.25}>
            <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl sm:p-8 lg:grid-cols-4 lg:gap-8">
              {home_content.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-white/10 sm:border-r sm:last:border-r-0 sm:pr-4"
                >
                  <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="text-gradient-hero"
                    />
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{stat.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== FEATURED PRODUCTS ===================== */}
      <section className="relative bg-slate-50/70 py-24">
        <div className="bg-grid-light pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
                Software Suite
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#071029] sm:text-4xl">
                Enterprise-Ready Software Products
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Battle-tested cloud platforms engineered for schools, enterprises, record labels,
                sales teams, and multi-store retail operations.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-blue-500 hover:text-blue-700"
              >
                View All Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id} className="h-full">
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section className="relative bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-700">
              Our Services
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#071029] sm:text-4xl">
              Full-Cycle Software Engineering & Design
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From product strategy and UI/UX craft to cloud-native engineering and digital
              transformation, we deliver software that compounds value.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <StaggerItem key={service.id}>
                <Link
                  href={`/services#${service.slug}`}
                  className="card-hover-glow group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg ${
                        idx % 3 === 0
                          ? "bg-gradient-to-br from-blue-600 to-cyan-500 shadow-blue-500/25"
                          : idx % 3 === 1
                          ? "bg-gradient-to-br from-cyan-500 to-teal-500 shadow-cyan-500/25"
                          : "bg-gradient-to-br from-indigo-600 to-purple-600 shadow-purple-500/25"
                      }`}
                    >
                      <DynamicIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-[#071029] transition group-hover:text-blue-700">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.short_description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {service.deliverables.slice(0, 2).map((d) => (
                      <span
                        key={d}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US (DARK NAVY) ===================== */}
      <section className="relative overflow-hidden bg-[#04091a] py-24 text-white">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Why Choose {company_info.name}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Engineered for Reliability, Speed & Long-Term Scale
            </h2>
            <p className="mt-3 text-base text-slate-300">
              We combine Silicon Valley engineering standards with transparent agile delivery and
              dedicated enterprise lifecycle support.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {home_content.whyChooseUs.map((item) => (
              <StaggerItem key={item.title}>
                <div className="glass-dark group h-full rounded-3xl p-7 transition hover:border-cyan-400/35 hover:bg-white/[0.08]">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/30 to-purple-600/30 text-cyan-300 ring-1 ring-white/15">
                      <DynamicIcon name={item.icon} className="h-6 w-6" />
                    </div>
                    {item.metric && (
                      <span className="font-display text-2xl font-extrabold text-gradient-hero">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== TECHNOLOGIES MARQUEE & GRID ===================== */}
      <section className="overflow-hidden border-b border-slate-200/70 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 ring-1 ring-cyan-200/70">
              Technology Stack
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#071029] sm:text-4xl">
              Technologies We Work With
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Modern, battle-tested frameworks and cloud platforms selected for speed, security,
              and developer velocity.
            </p>
          </Reveal>
        </div>

        {/* Continuous marquee strip */}
        <div className="relative mt-12">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

          <div className="animate-marquee gap-4 py-2">
            {[...home_content.technologies, ...home_content.technologies].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-3.5 shadow-sm transition hover:border-blue-400/50 hover:bg-white"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                  <DynamicIcon name={tech.icon} className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#071029]">{tech.name}</p>
                  <p className="text-[11px] font-medium text-slate-500">{tech.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== INDUSTRIES ===================== */}
      <section className="relative bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              Domain Expertise
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#071029] sm:text-4xl">
              Industries We Serve
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Deep vertical expertise across regulated, high-volume, and fast-scaling sectors.
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home_content.industries.map((ind) => (
              <StaggerItem key={ind.name}>
                <div className="card-hover-glow flex h-full gap-4 rounded-3xl border border-slate-200/80 bg-white p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                    <DynamicIcon name={ind.icon} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#071029]">{ind.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {ind.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="relative bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200/70">
              Client Stories
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#071029] sm:text-4xl">
              Trusted by Leaders Worldwide
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Hear how institutions, labels, and enterprises accelerate operations with our
              platforms.
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <figure className="card-hover-glow flex h-full flex-col rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-blue-200" />
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#071029]">{t.name}</p>
                        <p className="text-xs text-slate-500">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== LATEST BLOGS ===================== */}
      <section className="relative bg-slate-50/80 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-700">
                Insights & Blog
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#071029] sm:text-4xl">
                Latest Engineering & SaaS Insights
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-blue-500 hover:text-blue-700"
              >
                Explore All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-3">
            {latestBlogs.map((blog) => (
              <StaggerItem key={blog.id}>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="card-hover-glow group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#060e24]">
                    <Image
                      src={blog.cover_image || "/images/products/custom-solutions.jpg"}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {blog.category_name && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#04091a]/75 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                        {blog.category_name}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(blog.published_at)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {blog.read_time} min read
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#071029] transition group-hover:text-blue-700">
                      {blog.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 flex-1 text-sm text-slate-600">
                      {blog.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== CONTACT CTA BANNER ===================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-navy-hero relative overflow-hidden rounded-[36px] px-8 py-16 text-center shadow-2xl sm:px-14 lg:py-20">
              <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
              <div className="relative mx-auto max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {home_content.ctaBanner.badge}
                </span>
                <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {home_content.ctaBanner.title}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                  {home_content.ctaBanner.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href={home_content.ctaBanner.primaryHref}
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white"
                  >
                    {home_content.ctaBanner.primaryLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={home_content.ctaBanner.secondaryHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/18"
                  >
                    {home_content.ctaBanner.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
