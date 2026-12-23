import { getDb } from "./db";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_COMPANY_INFO,
  DEFAULT_FOOTER,
  DEFAULT_HOME_CONTENT,
  DEFAULT_NAVIGATION,
  DEFAULT_SOCIAL_LINKS,
} from "./seed-data";
import type {
  AboutContent,
  Blog,
  Category,
  CompanyInfo,
  Enquiry,
  FAQ,
  FooterConfig,
  HomeContent,
  NavItem,
  Product,
  ProductFAQ,
  ProductFeature,
  ProductModule,
  SeoEntityType,
  SeoMeta,
  Service,
  SiteSettingsBundle,
  SocialLink,
  Testimonial,
  User,
} from "./types";
import { safeJsonParse } from "./utils";

// ---------- Row mappers ----------

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: Number(row.id),
    name: String(row.name),
    slug: String(row.slug),
    category_id: row.category_id != null ? Number(row.category_id) : null,
    category_name: row.category_name ? String(row.category_name) : undefined,
    category_slug: row.category_slug ? String(row.category_slug) : undefined,
    tagline: String(row.tagline ?? ""),
    short_description: String(row.short_description ?? ""),
    overview: String(row.overview ?? ""),
    banner_image: String(row.banner_image ?? ""),
    cover_image: String(row.cover_image ?? ""),
    gallery: safeJsonParse<string[]>(String(row.gallery_json ?? "[]"), []),
    features: safeJsonParse<ProductFeature[]>(String(row.features_json ?? "[]"), []),
    modules: safeJsonParse<ProductModule[]>(String(row.modules_json ?? "[]"), []),
    benefits: safeJsonParse<string[]>(String(row.benefits_json ?? "[]"), []),
    industries: safeJsonParse<string[]>(String(row.industries_json ?? "[]"), []),
    technologies: safeJsonParse<string[]>(String(row.technologies_json ?? "[]"), []),
    faqs: safeJsonParse<ProductFAQ[]>(String(row.faqs_json ?? "[]"), []),
    live_demo_url: String(row.live_demo_url ?? ""),
    pricing_label: String(row.pricing_label ?? "Custom Enterprise"),
    version: String(row.version ?? "v1.0"),
    is_featured: Boolean(row.is_featured),
    status: row.status === "draft" ? "draft" : "published",
    sort_order: Number(row.sort_order ?? 0),
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

function mapService(row: Record<string, unknown>): Service {
  return {
    id: Number(row.id),
    title: String(row.title),
    slug: String(row.slug),
    short_description: String(row.short_description ?? ""),
    description: String(row.description ?? ""),
    icon: String(row.icon ?? "Code2"),
    features: safeJsonParse<string[]>(String(row.features_json ?? "[]"), []),
    deliverables: safeJsonParse<string[]>(String(row.deliverables_json ?? "[]"), []),
    image: String(row.image ?? ""),
    is_featured: Boolean(row.is_featured),
    sort_order: Number(row.sort_order ?? 0),
    status: row.status === "draft" ? "draft" : "published",
    created_at: String(row.created_at ?? ""),
  };
}

function mapBlog(row: Record<string, unknown>): Blog {
  return {
    id: Number(row.id),
    title: String(row.title),
    slug: String(row.slug),
    category_id: row.category_id != null ? Number(row.category_id) : null,
    category_name: row.category_name ? String(row.category_name) : undefined,
    category_slug: row.category_slug ? String(row.category_slug) : undefined,
    excerpt: String(row.excerpt ?? ""),
    content: String(row.content ?? ""),
    cover_image: String(row.cover_image ?? ""),
    author_name: String(row.author_name ?? ""),
    author_role: String(row.author_role ?? ""),
    author_avatar: String(row.author_avatar ?? ""),
    tags: safeJsonParse<string[]>(String(row.tags_json ?? "[]"), []),
    read_time: Number(row.read_time ?? 4),
    status: row.status === "draft" ? "draft" : "published",
    published_at: String(row.published_at ?? ""),
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

function mapTestimonial(row: Record<string, unknown>): Testimonial {
  return {
    id: Number(row.id),
    name: String(row.name),
    role: String(row.role ?? ""),
    company: String(row.company ?? ""),
    quote: String(row.quote ?? ""),
    rating: Number(row.rating ?? 5),
    avatar: String(row.avatar ?? ""),
    product_name: String(row.product_name ?? ""),
    is_featured: Boolean(row.is_featured),
    sort_order: Number(row.sort_order ?? 0),
    status: row.status === "draft" ? "draft" : "published",
    created_at: String(row.created_at ?? ""),
  };
}

function mapSeo(row: Record<string, unknown>): SeoMeta {
  return {
    id: Number(row.id),
    entity_type: row.entity_type as SeoEntityType,
    entity_key: String(row.entity_key),
    meta_title: String(row.meta_title ?? ""),
    meta_description: String(row.meta_description ?? ""),
    meta_keywords: String(row.meta_keywords ?? ""),
    canonical_url: String(row.canonical_url ?? ""),
    og_title: String(row.og_title ?? ""),
    og_description: String(row.og_description ?? ""),
    og_image: String(row.og_image ?? ""),
    twitter_card: row.twitter_card === "summary" ? "summary" : "summary_large_image",
    robots_index: Boolean(row.robots_index),
    robots_follow: Boolean(row.robots_follow),
    focus_keyword: String(row.focus_keyword ?? ""),
    schema_markup: String(row.schema_markup ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

// ---------- Settings ----------

export function getSetting<T>(key: string, fallback: T): T {
  const db = getDb();
  const row = db.prepare("SELECT value_json FROM site_settings WHERE key = ?").get(key) as
    | { value_json: string }
    | undefined;
  if (!row) return fallback;
  return safeJsonParse<T>(row.value_json, fallback);
}

export function setSetting<T>(key: string, value: T): void {
  const db = getDb();
  db.prepare(`
    INSERT INTO site_settings (key, value_json, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')
  `).run(key, JSON.stringify(value));
}

export function getSiteSettingsBundle(): SiteSettingsBundle {
  return {
    company_info: getSetting<CompanyInfo>("company_info", DEFAULT_COMPANY_INFO),
    navigation: getSetting<NavItem[]>("navigation", DEFAULT_NAVIGATION),
    footer: getSetting<FooterConfig>("footer", DEFAULT_FOOTER),
    social_links: getSetting<SocialLink[]>("social_links", DEFAULT_SOCIAL_LINKS),
    home_content: getSetting<HomeContent>("home_content", DEFAULT_HOME_CONTENT),
    about_content: getSetting<AboutContent>("about_content", DEFAULT_ABOUT_CONTENT),
  };
}

// ---------- Categories ----------

function toPlain<T>(row: unknown): T {
  return { ...(row as Record<string, unknown>) } as T;
}

function toPlainArray<T>(rows: unknown[]): T[] {
  return rows.map((r) => toPlain<T>(r));
}

export function listCategories(type?: "product" | "blog"): Category[] {
  const db = getDb();
  if (type === "product") {
    return toPlainArray<Category>(
      db
        .prepare(`
          SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS item_count
          FROM categories c WHERE c.type = 'product' ORDER BY c.sort_order ASC, c.name ASC
        `)
        .all()
    );
  }
  if (type === "blog") {
    return toPlainArray<Category>(
      db
        .prepare(`
          SELECT c.*, (SELECT COUNT(*) FROM blogs b WHERE b.category_id = c.id) AS item_count
          FROM categories c WHERE c.type = 'blog' ORDER BY c.sort_order ASC, c.name ASC
        `)
        .all()
    );
  }
  return toPlainArray<Category>(
    db
      .prepare(`
        SELECT c.*,
          CASE WHEN c.type = 'product'
            THEN (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id)
            ELSE (SELECT COUNT(*) FROM blogs b WHERE b.category_id = c.id)
          END AS item_count
        FROM categories c ORDER BY c.type ASC, c.sort_order ASC, c.name ASC
      `)
      .all()
  );
}

export function getCategoryBySlug(slug: string): Category | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM categories WHERE slug = ?").get(slug);
  return row ? toPlain<Category>(row) : null;
}

// ---------- Products ----------

export function listProducts(opts?: {
  featuredOnly?: boolean;
  publishedOnly?: boolean;
  categorySlug?: string;
  search?: string;
  limit?: number;
}): Product[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: (string | number)[] = [];

  if (opts?.publishedOnly) clauses.push("p.status = 'published'");
  if (opts?.featuredOnly) clauses.push("p.is_featured = 1");
  if (opts?.categorySlug) {
    clauses.push("c.slug = ?");
    params.push(opts.categorySlug);
  }
  if (opts?.search) {
    const q = `%${opts.search.trim()}%`;
    clauses.push("(p.name LIKE ? OR p.short_description LIKE ? OR p.tagline LIKE ? OR c.name LIKE ?)");
    params.push(q, q, q, q);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const limit = opts?.limit ? `LIMIT ${Number(opts.limit)}` : "";

  const rows = db
    .prepare(`
      SELECT p.*, c.name AS category_name, c.slug AS category_slug
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      ${where}
      ORDER BY p.sort_order ASC, p.created_at DESC
      ${limit}
    `)
    .all(...params) as Record<string, unknown>[];

  return rows.map(mapProduct);
}

export function getProductBySlug(slug: string, includeDraft = false): Product | null {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT p.*, c.name AS category_name, c.slug AS category_slug
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.slug = ? ${includeDraft ? "" : "AND p.status = 'published'"}
    `)
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapProduct(row) : null;
}

export function getProductById(id: number): Product | null {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT p.*, c.name AS category_name, c.slug AS category_slug
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.id = ?
    `)
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapProduct(row) : null;
}

// ---------- Services ----------

export function listServices(publishedOnly = true): Service[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM services ${publishedOnly ? "WHERE status = 'published'" : ""} ORDER BY sort_order ASC, id ASC`
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapService);
}

// ---------- Blogs ----------

export function listBlogs(opts?: {
  publishedOnly?: boolean;
  categorySlug?: string;
  tag?: string;
  search?: string;
  limit?: number;
  excludeSlug?: string;
}): Blog[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: (string | number)[] = [];

  if (opts?.publishedOnly) clauses.push("b.status = 'published'");
  if (opts?.categorySlug) {
    clauses.push("c.slug = ?");
    params.push(opts.categorySlug);
  }
  if (opts?.excludeSlug) {
    clauses.push("b.slug != ?");
    params.push(opts.excludeSlug);
  }
  if (opts?.search) {
    const q = `%${opts.search.trim()}%`;
    clauses.push("(b.title LIKE ? OR b.excerpt LIKE ? OR b.content LIKE ? OR b.tags_json LIKE ?)");
    params.push(q, q, q, q);
  }
  if (opts?.tag) {
    clauses.push("LOWER(b.tags_json) LIKE ?");
    params.push(`%${opts.tag.toLowerCase()}%`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const limit = opts?.limit ? `LIMIT ${Number(opts.limit)}` : "";

  const rows = db
    .prepare(`
      SELECT b.*, c.name AS category_name, c.slug AS category_slug
      FROM blogs b
      LEFT JOIN categories c ON c.id = b.category_id
      ${where}
      ORDER BY b.published_at DESC, b.id DESC
      ${limit}
    `)
    .all(...params) as Record<string, unknown>[];

  return rows.map(mapBlog);
}

export function getBlogBySlug(slug: string, includeDraft = false): Blog | null {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT b.*, c.name AS category_name, c.slug AS category_slug
      FROM blogs b
      LEFT JOIN categories c ON c.id = b.category_id
      WHERE b.slug = ? ${includeDraft ? "" : "AND b.status = 'published'"}
    `)
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapBlog(row) : null;
}

export function getBlogById(id: number): Blog | null {
  const db = getDb();
  const row = db
    .prepare(`
      SELECT b.*, c.name AS category_name, c.slug AS category_slug
      FROM blogs b
      LEFT JOIN categories c ON c.id = b.category_id
      WHERE b.id = ?
    `)
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapBlog(row) : null;
}

// ---------- Testimonials & FAQs ----------

export function listTestimonials(publishedOnly = true): Testimonial[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM testimonials ${publishedOnly ? "WHERE status = 'published'" : ""} ORDER BY sort_order ASC, id DESC`
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapTestimonial);
}

export function listFaqs(publishedOnly = true): FAQ[] {
  const db = getDb();
  return toPlainArray<FAQ>(
    db
      .prepare(
        `SELECT * FROM faqs ${publishedOnly ? "WHERE status = 'published'" : ""} ORDER BY sort_order ASC, id ASC`
      )
      .all()
  );
}

// ---------- Enquiries ----------

export function listEnquiries(status?: string): Enquiry[] {
  const db = getDb();
  if (status && ["new", "contacted", "qualified", "closed"].includes(status)) {
    return toPlainArray<Enquiry>(
      db
        .prepare("SELECT * FROM enquiries WHERE status = ? ORDER BY created_at DESC, id DESC")
        .all(status)
    );
  }
  return toPlainArray<Enquiry>(
    db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC, id DESC").all()
  );
}

// ---------- SEO Metadata ----------

export function getSeoMeta(entityType: SeoEntityType, entityKey: string): SeoMeta | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM seo_meta WHERE entity_type = ? AND entity_key = ?")
    .get(entityType, entityKey) as Record<string, unknown> | undefined;
  return row ? mapSeo(row) : null;
}

export function listAllSeoMeta(): SeoMeta[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM seo_meta ORDER BY entity_type ASC, entity_key ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapSeo);
}

export function upsertSeoMeta(data: Omit<SeoMeta, "id" | "updated_at">): SeoMeta {
  const db = getDb();
  db.prepare(`
    INSERT INTO seo_meta (
      entity_type, entity_key, meta_title, meta_description, meta_keywords,
      canonical_url, og_title, og_description, og_image, twitter_card,
      robots_index, robots_follow, focus_keyword, schema_markup, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(entity_type, entity_key) DO UPDATE SET
      meta_title = excluded.meta_title,
      meta_description = excluded.meta_description,
      meta_keywords = excluded.meta_keywords,
      canonical_url = excluded.canonical_url,
      og_title = excluded.og_title,
      og_description = excluded.og_description,
      og_image = excluded.og_image,
      twitter_card = excluded.twitter_card,
      robots_index = excluded.robots_index,
      robots_follow = excluded.robots_follow,
      focus_keyword = excluded.focus_keyword,
      schema_markup = excluded.schema_markup,
      updated_at = datetime('now')
  `).run(
    data.entity_type,
    data.entity_key,
    data.meta_title,
    data.meta_description,
    data.meta_keywords,
    data.canonical_url,
    data.og_title,
    data.og_description,
    data.og_image,
    data.twitter_card,
    data.robots_index ? 1 : 0,
    data.robots_follow ? 1 : 0,
    data.focus_keyword,
    data.schema_markup
  );
  return getSeoMeta(data.entity_type, data.entity_key)!;
}

// ---------- Users ----------

export function listUsers(): User[] {
  const db = getDb();
  return toPlainArray<User>(
    db
      .prepare("SELECT id, name, email, role, avatar, active, created_at FROM users ORDER BY id ASC")
      .all()
  );
}

// ---------- Dashboard Analytics ----------

export function getDashboardStats() {
  const db = getDb();
  const count = (sql: string) => (db.prepare(sql).get() as { c: number }).c;

  const productsTotal = count("SELECT COUNT(*) as c FROM products");
  const productsPublished = count("SELECT COUNT(*) as c FROM products WHERE status = 'published'");
  const blogsTotal = count("SELECT COUNT(*) as c FROM blogs");
  const blogsPublished = count("SELECT COUNT(*) as c FROM blogs WHERE status = 'published'");
  const servicesTotal = count("SELECT COUNT(*) as c FROM services");
  const testimonialsTotal = count("SELECT COUNT(*) as c FROM testimonials");
  const faqsTotal = count("SELECT COUNT(*) as c FROM faqs");
  const enquiriesTotal = count("SELECT COUNT(*) as c FROM enquiries");
  const enquiriesNew = count("SELECT COUNT(*) as c FROM enquiries WHERE status = 'new'");
  const enquiriesDemo = count("SELECT COUNT(*) as c FROM enquiries WHERE type = 'demo'");
  const seoEntries = count("SELECT COUNT(*) as c FROM seo_meta");

  const enquiryByStatus = toPlainArray<{ status: string; count: number }>(
    db.prepare("SELECT status, COUNT(*) as count FROM enquiries GROUP BY status").all()
  );

  const productsByCategory = toPlainArray<{ name: string; count: number }>(
    db
      .prepare(`
        SELECT COALESCE(c.name, 'Uncategorized') as name, COUNT(p.id) as count
        FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
        GROUP BY c.id
        ORDER BY count DESC
      `)
      .all()
  );

  const recentEnquiries = toPlainArray<Enquiry>(
    db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC, id DESC LIMIT 6").all()
  );

  const allSeo = listAllSeoMeta();
  const indexedCount = allSeo.filter((s) => s.robots_index).length;
  const seoWithDesc = allSeo.filter((s) => s.meta_description.trim().length >= 80).length;
  const seoWithOg = allSeo.filter((s) => s.og_image.trim().length > 0).length;
  const seoHealthScore =
    allSeo.length > 0
      ? Math.round(((seoWithDesc + seoWithOg + indexedCount) / (allSeo.length * 3)) * 100)
      : 0;

  return {
    totals: {
      productsTotal,
      productsPublished,
      blogsTotal,
      blogsPublished,
      servicesTotal,
      testimonialsTotal,
      faqsTotal,
      enquiriesTotal,
      enquiriesNew,
      enquiriesDemo,
      seoEntries,
      seoHealthScore,
      indexedCount,
    },
    enquiryByStatus,
    productsByCategory,
    recentEnquiries,
  };
}
