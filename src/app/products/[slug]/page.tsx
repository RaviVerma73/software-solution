import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { DynamicIcon } from "@/components/DynamicIcon";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion, ProductGallery } from "@/components/ProductDetailClient";
import { Reveal } from "@/components/MotionPrimitives";
import { getProductBySlug, getSeoMeta, listProducts } from "@/lib/repository";
import {
  buildBreadcrumbSchema,
  buildDynamicMetadata,
  buildFaqSchema,
  buildProductSchema,
  parseCustomSchema,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | NexaCore" };

  return buildDynamicMetadata("product", product.slug, {
    title: `${product.name} | ${product.category_name || "Enterprise Software"} — NexaCore`,
    description: product.short_description,
    keywords: `${product.name}, ${product.category_name || ""}, ${product.industries.join(", ")}`,
    path: `/products/${product.slug}`,
    ogImage: product.cover_image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = listProducts({ publishedOnly: true })
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const seo = getSeoMeta("product", product.slug);
  const customSchema = parseCustomSchema(seo?.schema_markup);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  const gallery = product.gallery.length
    ? product.gallery
    : product.cover_image
    ? [product.cover_image]
    : [];

  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={buildProductSchema(product)} />
      {product.faqs.length > 0 && <JsonLd data={buildFaqSchema(product.faqs)} />}
      {customSchema && <JsonLd data={customSchema} />}

      {/* ================= BANNER & INTRO ================= */}
      <section className="bg-navy-hero relative overflow-hidden pb-20 pt-32 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-cyan-300">{product.name}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                {product.category_name && (
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    {product.category_name}
                  </span>
                )}
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                  {product.version}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-cyan-200">{product.tagline}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {product.short_description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#request-demo"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                >
                  Request Live Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
                {product.live_demo_url && (
                  <a
                    href={product.live_demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Preview Demo
                  </a>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="font-semibold text-white">{product.pricing_label}</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Enterprise Security
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  Modular & Customizable
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-dark relative aspect-[16/10] overflow-hidden rounded-3xl p-2 shadow-2xl">
                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#060e24]">
                  <Image
                    src={product.banner_image || product.cover_image || "/images/products/custom-solutions.jpg"}
                    alt={`${product.name} interface showcase`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OVERVIEW & BENEFITS ================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                Product Overview
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#071029]">
                Built to Simplify Complex Operations
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                {product.overview.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/80 via-white to-purple-50/70 p-7 shadow-sm">
                <h3 className="font-display text-xl font-bold text-[#071029]">
                  Key Business Benefits
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      {product.features.length > 0 && (
        <section className="bg-slate-50/80 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                Capabilities
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-[#071029]">
                Features & Functionalities
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {product.features.map((feat) => (
                <div
                  key={feat.title}
                  className="card-hover-glow rounded-3xl border border-slate-200/80 bg-white p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/20">
                    <DynamicIcon name={feat.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#071029]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= MODULES ================= */}
      {product.modules.length > 0 && (
        <section className="bg-[#04091a] py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Modular Architecture
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white">
                Core Platform Modules
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {product.modules.map((mod) => (
                <div key={mod.name} className="glass-dark rounded-3xl p-7">
                  <h3 className="font-display text-xl font-bold text-white">{mod.name}</h3>
                  <p className="mt-2 text-sm text-slate-300">{mod.description}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {mod.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-cyan-200 ring-1 ring-white/10"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= GALLERY ================= */}
      {gallery.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-10 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
                Interface Showcase
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#071029]">
                Screenshots & Gallery
              </h2>
            </Reveal>
            <ProductGallery images={gallery} productName={product.name} />
          </div>
        </section>
      )}

      {/* ================= INDUSTRIES & TECH ================= */}
      <section className="border-y border-slate-200/70 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#071029]">
                <Building2 className="h-5 w-5 text-blue-600" />
                Industries Served
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.industries.map((ind) => (
                  <span
                    key={ind}
                    className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#071029]">
                <Layers className="h-5 w-5 text-purple-600" />
                Technology Stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQs & REQUEST DEMO ================= */}
      <section id="request-demo" className="scroll-mt-24 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                Frequently Asked
              </span>
              <h2 className="mt-2 mb-6 font-display text-3xl font-extrabold text-[#071029]">
                {product.name} FAQs
              </h2>
              {product.faqs.length > 0 ? (
                <FaqAccordion faqs={product.faqs} />
              ) : (
                <p className="text-sm text-slate-600">
                  Have questions about deployment, pricing, or integrations? Submit the demo form
                  and our architects will answer everything directly.
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 shadow-xl shadow-slate-900/5 sm:p-9">
                <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Personalized Walkthrough
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#071029]">
                  Request a Free {product.name} Demo
                </h2>
                <p className="mt-1.5 mb-6 text-sm text-slate-600">
                  See live workflows, custom branding options, and deployment timelines tailored
                  to your team.
                </p>
                <EnquiryForm
                  type="demo"
                  productId={product.id}
                  productName={product.name}
                  sourcePage={`/products/${product.slug}`}
                  submitLabel={`Request ${product.name} Demo`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RELATED PRODUCTS ================= */}
      {related.length > 0 && (
        <section className="bg-slate-50/80 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex items-end justify-between">
              <h2 className="font-display text-3xl font-extrabold text-[#071029]">
                Related Software Products
              </h2>
              <Link
                href="/products"
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                View all →
              </Link>
            </div>
            <div className="grid gap-7 md:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
