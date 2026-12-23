import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/ProductDetailClient";
import { getSiteSettingsBundle, listFaqs } from "@/lib/repository";
import { buildBreadcrumbSchema, buildDynamicMetadata, buildFaqSchema } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return buildDynamicMetadata("page", "contact", {
    title: "Contact Us | Request Free Consultation — NexaCore",
    description:
      "Connect with NexaCore for enterprise software demos, custom development quotes, email, phone, and WhatsApp support.",
    path: "/contact",
  });
}

export default function ContactPage() {
  const { company_info } = getSiteSettingsBundle();
  const faqs = listFaqs(true);
  const waHref = `https://wa.me/${company_info.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    `Hello ${company_info.name}, I would like a free software consultation.`
  )}`;

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      {faqs.length > 0 && <JsonLd data={buildFaqSchema(faqs)} />}

      <section className="bg-gradient-to-b from-slate-50 to-white pb-12 pt-32">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            Get In Touch
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#071029] sm:text-5xl">
            Let&apos;s Build Something <span className="text-gradient-brand">Extraordinary</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Request a live demo, discuss a custom software roadmap, or reach our enterprise team
            directly via phone, email, or WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="bg-navy-hero rounded-3xl p-8 text-white shadow-xl">
                <h2 className="font-display text-2xl font-bold">Contact Information</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Average response time: <strong className="text-cyan-300">{company_info.responseTime}</strong>
                </p>

                <div className="mt-8 space-y-5">
                  <a
                    href={`mailto:${company_info.email}`}
                    className="flex items-start gap-4 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 transition hover:bg-white/12"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/25 text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">{company_info.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${company_info.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-start gap-4 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 transition hover:bg-white/12"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/25 text-purple-200">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">{company_info.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/25 text-cyan-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Office</p>
                      <p className="mt-0.5 text-sm text-white">
                        {company_info.address}, {company_info.city}, {company_info.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/25 text-amber-300">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Business Hours</p>
                      <p className="mt-0.5 text-sm text-white">{company_info.officeHours}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">
                <h2 className="font-display text-2xl font-extrabold text-[#071029]">
                  Send Us a Message
                </h2>
                <p className="mt-1.5 mb-7 text-sm text-slate-600">
                  Share a quick overview of your software goals and we&apos;ll schedule a free
                  consultation.
                </p>
                <EnquiryForm
                  type="contact"
                  sourcePage="/contact"
                  submitLabel="Send Message & Request Consultation"
                />
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          {company_info.mapEmbedUrl && (
            <div className="mt-14 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <iframe
                title={`${company_info.name} Office Map`}
                src={company_info.mapEmbedUrl}
                width="100%"
                height="360"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
          )}

          {/* FAQs */}
          {faqs.length > 0 && (
            <div className="mx-auto mt-20 max-w-3xl">
              <h2 className="mb-6 text-center font-display text-3xl font-extrabold text-[#071029]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={faqs} />
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
