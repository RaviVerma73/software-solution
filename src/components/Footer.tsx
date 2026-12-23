import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { CompanyInfo, FooterConfig, SocialLink } from "@/lib/types";

export function Footer({
  company,
  footer,
  socialLinks,
}: {
  company: CompanyInfo;
  footer: FooterConfig;
  socialLinks: SocialLink[];
}) {
  const year = String(new Date().getFullYear());
  const copyrightText = footer.copyright.replace("{year}", year);
  const waHref = `https://wa.me/${company.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    `Hello ${company.name}, I would like to discuss a software solution.`
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#04091a] text-slate-300">
      {/* Subtle decorative glows */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        {/* Top CTA strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-600/15 via-cyan-500/10 to-purple-600/15 p-8 backdrop-blur-xl md:flex-row md:items-center md:p-10">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {footer.ctaHeading}
            </h3>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              {footer.ctaSubtext}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
            >
              Book Free Demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 shadow-lg shadow-blue-600/30">
                <Layers className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                {company.logoText}
                <span className="text-gradient-hero">{company.logoAccent}</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {footer.description}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-slate-300">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2.5 transition hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                {company.email}
              </a>
              <a
                href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2.5 transition hover:text-cyan-300"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
                {company.phone}
              </a>
              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>
                  {company.address}, {company.city}, {company.country}
                </span>
              </div>
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-slate-400 transition hover:text-cyan-300"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Connect
            </h4>
            <div className="mt-4 space-y-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5 text-blue-400" />
                  <span>{s.platform}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                SLA Response
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">
                {company.responseTime}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>{copyrightText}</p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap.xml" className="transition hover:text-slate-300">
              XML Sitemap
            </Link>
            <Link href="/robots.txt" className="transition hover:text-slate-300">
              Robots.txt
            </Link>
            <Link href="/contact" className="transition hover:text-slate-300">
              Privacy & Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
