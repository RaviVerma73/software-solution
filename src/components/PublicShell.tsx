import React from "react";
import { getSiteSettingsBundle } from "@/lib/repository";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const { company_info, navigation, footer, social_links } = getSiteSettingsBundle();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar company={company_info} navigation={navigation} />
      <main className="flex-1">{children}</main>
      <Footer company={company_info} footer={footer} socialLinks={social_links} />
      <WhatsAppFloat whatsapp={company_info.whatsapp} companyName={company_info.name} />
    </div>
  );
}
