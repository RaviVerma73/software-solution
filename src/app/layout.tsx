import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationSchema } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "NexaCore | Transforming Ideas Into Powerful Digital Solutions",
    template: "%s",
  },
  description:
    "Enterprise software solutions company specializing in School ERP, HRMS, Music Distribution, CRM, Billing & Inventory software, and custom digital product engineering.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = buildOrganizationSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-blue-600/20 selection:text-blue-950">
        <JsonLd data={orgSchema} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
