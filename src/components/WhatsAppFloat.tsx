"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({
  whatsapp,
  companyName,
}: {
  whatsapp: string;
  companyName: string;
}) {
  const digits = whatsapp.replace(/[^\d]/g, "");
  if (!digits) return null;
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    `Hi ${companyName}, I'd like to explore your software solutions.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-6px_rgba(16,185,129,0.55)] transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_38px_-8px_rgba(16,185,129,0.65)]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
