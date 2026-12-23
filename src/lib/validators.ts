import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address").max(180),
  password: z.string().min(6, "Password must be at least 6 characters").max(200),
});

export const categorySchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().max(140).optional().default(""),
  type: z.enum(["product", "blog"]),
  description: z.string().max(500).optional().default(""),
  icon: z.string().max(60).optional().default("Layers"),
  sort_order: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const productSchema = z.object({
  name: z.string().min(2).max(160),
  slug: z.string().max(160).optional().default(""),
  category_id: z.coerce.number().int().positive().nullable().optional().default(null),
  tagline: z.string().max(240).optional().default(""),
  short_description: z.string().min(10).max(600),
  overview: z.string().max(10000).optional().default(""),
  banner_image: z.string().max(500).optional().default(""),
  cover_image: z.string().max(500).optional().default(""),
  gallery: z.array(z.string().max(500)).optional().default([]),
  features: z
    .array(
      z.object({
        title: z.string().min(1).max(160),
        description: z.string().max(600).default(""),
        icon: z.string().max(60).optional().default("Sparkles"),
      })
    )
    .optional()
    .default([]),
  modules: z
    .array(
      z.object({
        name: z.string().min(1).max(160),
        description: z.string().max(600).default(""),
        highlights: z.array(z.string().max(200)).optional().default([]),
      })
    )
    .optional()
    .default([]),
  benefits: z.array(z.string().max(300)).optional().default([]),
  industries: z.array(z.string().max(120)).optional().default([]),
  technologies: z.array(z.string().max(100)).optional().default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().min(3).max(300),
        answer: z.string().min(3).max(2000),
      })
    )
    .optional()
    .default([]),
  live_demo_url: z.string().max(500).optional().default(""),
  pricing_label: z.string().max(120).optional().default("Custom Enterprise"),
  version: z.string().max(40).optional().default("v2.0"),
  is_featured: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("published"),
  sort_order: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const serviceSchema = z.object({
  title: z.string().min(2).max(160),
  slug: z.string().max(160).optional().default(""),
  short_description: z.string().min(10).max(500),
  description: z.string().max(8000).optional().default(""),
  icon: z.string().max(60).optional().default("Code2"),
  features: z.array(z.string().max(240)).optional().default([]),
  deliverables: z.array(z.string().max(240)).optional().default([]),
  image: z.string().max(500).optional().default(""),
  is_featured: z.boolean().optional().default(true),
  sort_order: z.coerce.number().int().min(0).max(9999).optional().default(0),
  status: z.enum(["published", "draft"]).optional().default("published"),
});

export const blogSchema = z.object({
  title: z.string().min(3).max(220),
  slug: z.string().max(200).optional().default(""),
  category_id: z.coerce.number().int().positive().nullable().optional().default(null),
  excerpt: z.string().min(10).max(600),
  content: z.string().min(20).max(50000),
  cover_image: z.string().max(500).optional().default(""),
  author_name: z.string().min(2).max(120).default("NexaCore Editorial"),
  author_role: z.string().max(120).optional().default("Engineering Team"),
  author_avatar: z.string().max(500).optional().default(""),
  tags: z.array(z.string().max(60)).optional().default([]),
  read_time: z.coerce.number().int().min(1).max(60).optional(),
  status: z.enum(["published", "draft"]).optional().default("published"),
  published_at: z.string().max(60).optional(),
});

export const testimonialSchema = z.object({
  name: z.string().min(2).max(120),
  role: z.string().max(120).default(""),
  company: z.string().max(140).default(""),
  quote: z.string().min(10).max(1200),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  avatar: z.string().max(500).optional().default(""),
  product_name: z.string().max(160).optional().default(""),
  is_featured: z.boolean().optional().default(true),
  sort_order: z.coerce.number().int().min(0).max(9999).optional().default(0),
  status: z.enum(["published", "draft"]).optional().default("published"),
});

export const faqSchema = z.object({
  question: z.string().min(5).max(320),
  answer: z.string().min(5).max(3000),
  category: z.string().max(100).optional().default("General"),
  sort_order: z.coerce.number().int().min(0).max(9999).optional().default(0),
  status: z.enum(["published", "draft"]).optional().default("published"),
});

export const enquiryCreateSchema = z.object({
  type: z.enum(["contact", "demo", "product"]).optional().default("contact"),
  name: z.string().min(2, "Please enter your name").max(120),
  email: z.string().email("Please enter a valid email").max(180),
  phone: z.string().max(40).optional().default(""),
  company: z.string().max(140).optional().default(""),
  product_id: z.coerce.number().int().positive().nullable().optional().default(null),
  product_name: z.string().max(180).optional().default(""),
  subject: z.string().max(220).optional().default(""),
  message: z.string().min(5, "Please share a few details about your requirement").max(3000),
  source_page: z.string().max(200).optional().default("/"),
  website: z.string().optional().default(""), // honeypot field
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "qualified", "closed"]).optional(),
  notes: z.string().max(2000).optional(),
});

export const seoMetaSchema = z.object({
  entity_type: z.enum(["page", "product", "blog", "category", "service"]),
  entity_key: z.string().min(1).max(200),
  meta_title: z.string().max(200).default(""),
  meta_description: z.string().max(500).default(""),
  meta_keywords: z.string().max(500).default(""),
  canonical_url: z.string().max(500).default(""),
  og_title: z.string().max(200).default(""),
  og_description: z.string().max(500).default(""),
  og_image: z.string().max(500).default(""),
  twitter_card: z.enum(["summary", "summary_large_image"]).default("summary_large_image"),
  robots_index: z.boolean().default(true),
  robots_follow: z.boolean().default(true),
  focus_keyword: z.string().max(120).default(""),
  schema_markup: z.string().max(12000).default(""),
});

export const createUserSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
  role: z.enum(["admin", "editor"]).default("editor"),
});
