import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { DynamicIcon } from "@/components/DynamicIcon";
import { Reveal } from "@/components/MotionPrimitives";
import { listServices } from "@/lib/repository";
import { buildBreadcrumbSchema, buildDynamicMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return buildDynamicMetadata("page", "services", {
    title: "Software Development Services | NexaCore",
    description:
      "Custom software development, web development, mobile app development, UI/UX design, ERP development, and digital transformation.",
    path: "/services",
  });
}

export default function ServicesPage() {
  const services = listServices(true);

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="bg-navy-hero relative overflow-hidden pb-16 pt-32 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            End-to-End Capabilities
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Engineering & <span className="text-gradient-hero">Digital Services</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Dedicated senior engineering pods helping organizations design, build, modernize, and
            scale software with measurable ROI.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/75 py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {services.map((service, idx) => (
            <Reveal key={service.id}>
              <article
                id={service.slug}
                className="grid scroll-mt-28 items-center gap-10 overflow-hidden rounded-[32px] border border-slate-200/80 bg-white p-7 shadow-sm lg:grid-cols-12 lg:p-10"
              >
                <div
                  className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25">
                    <DynamicIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-extrabold text-[#071029]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.description || service.short_description}
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-100"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <Link
                      href="/contact"
                      className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                    >
                      Discuss This Service
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#060e24] shadow-xl">
                    <Image
                      src={service.image || "/images/products/custom-solutions.jpg"}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
