import type { Metadata } from "next";
import { getSeoMeta, getSiteSettingsBundle } from "./repository";
import type { Blog, Product, SeoEntityType } from "./types";
import { absoluteUrl, getSiteUrl } from "./utils";

interface MetadataFallback {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  ogImage?: string;
  type?: "website" | "article";
}

export function buildDynamicMetadata(
  entityType: SeoEntityType,
  entityKey: string,
  fallback: MetadataFallback
): Metadata {
  const seo = getSeoMeta(entityType, entityKey);
  const { company_info } = getSiteSettingsBundle();

  const title = seo?.meta_title?.trim() || fallback.title;
  const description = seo?.meta_description?.trim() || fallback.description;
  const keywords = (seo?.meta_keywords || fallback.keywords || "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  const canonical = absoluteUrl(seo?.canonical_url?.trim() || fallback.path);
  const ogTitle = seo?.og_title?.trim() || title;
  const ogDescription = seo?.og_description?.trim() || description;
  const ogImage = absoluteUrl(seo?.og_image?.trim() || fallback.ogImage || "/images/products/custom-solutions.jpg");
  const robotsIndex = seo ? seo.robots_index : true;
  const robotsFollow = seo ? seo.robots_follow : true;

  return {
    title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical },
    robots: {
      index: robotsIndex,
      follow: robotsFollow,
      googleBot: {
        index: robotsIndex,
        follow: robotsFollow,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: company_info.name,
      type: fallback.type || "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: seo?.twitter_card || "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

export function buildOrganizationSchema() {
  const { company_info, social_links } = getSiteSettingsBundle();
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company_info.legalName || company_info.name,
    url: baseUrl,
    logo: absoluteUrl("/images/products/custom-solutions.jpg"),
    description: company_info.tagline,
    email: company_info.email,
    telephone: company_info.phone,
    foundingDate: company_info.foundedYear,
    address: {
      "@type": "PostalAddress",
      streetAddress: company_info.address,
      addressLocality: company_info.city,
      addressCountry: company_info.country,
    },
    sameAs: social_links.map((s) => s.url).filter(Boolean),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildProductSchema(product: Product) {
  const { company_info } = getSiteSettingsBundle();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.short_description,
    applicationCategory: product.category_name || "BusinessApplication",
    operatingSystem: "Cloud / Web / iOS / Android",
    softwareVersion: product.version,
    url: absoluteUrl(`/products/${product.slug}`),
    image: absoluteUrl(product.cover_image || "/images/products/custom-solutions.jpg"),
    publisher: {
      "@type": "Organization",
      name: company_info.name,
      url: getSiteUrl(),
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: "0",
      description: product.pricing_label,
      availability: "https://schema.org/InStock",
    },
    featureList: product.features.map((f) => f.title),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(blog: Blog) {
  const { company_info } = getSiteSettingsBundle();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    image: [absoluteUrl(blog.cover_image || "/images/products/custom-solutions.jpg")],
    datePublished: blog.published_at || blog.created_at,
    dateModified: blog.updated_at || blog.published_at,
    author: {
      "@type": "Person",
      name: blog.author_name,
      jobTitle: blog.author_role,
    },
    publisher: {
      "@type": "Organization",
      name: company_info.name,
      url: getSiteUrl(),
    },
    mainEntityOfPage: absoluteUrl(`/blog/${blog.slug}`),
    keywords: blog.tags.join(", "),
  };
}

export function parseCustomSchema(raw: string | undefined): Record<string, unknown> | null {
  if (!raw || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : null;
  } catch {
    return null;
  }
}
