import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "./auth";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_COMPANY_INFO,
  DEFAULT_FOOTER,
  DEFAULT_HOME_CONTENT,
  DEFAULT_NAVIGATION,
  DEFAULT_SOCIAL_LINKS,
  SEED_BLOGS,
  SEED_CATEGORIES,
  SEED_ENQUIRIES,
  SEED_FAQS,
  SEED_PAGE_SEO,
  SEED_PRODUCTS,
  SEED_SERVICES,
  SEED_TESTIMONIALS,
} from "./seed-data";

const globalForDb = globalThis as unknown as {
  __nexacoreDb?: DatabaseSync;
  __nexacoreInitialized?: boolean;
};

function getDatabasePath(): string {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  return path.join(dataDir, "nexacore.db");
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor' CHECK(role IN ('admin', 'editor')),
      avatar TEXT DEFAULT '',
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL CHECK(type IN ('product', 'blog')),
      description TEXT DEFAULT '',
      icon TEXT DEFAULT 'Layers',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      tagline TEXT DEFAULT '',
      short_description TEXT NOT NULL,
      overview TEXT DEFAULT '',
      banner_image TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      gallery_json TEXT NOT NULL DEFAULT '[]',
      features_json TEXT NOT NULL DEFAULT '[]',
      modules_json TEXT NOT NULL DEFAULT '[]',
      benefits_json TEXT NOT NULL DEFAULT '[]',
      industries_json TEXT NOT NULL DEFAULT '[]',
      technologies_json TEXT NOT NULL DEFAULT '[]',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      live_demo_url TEXT DEFAULT '',
      pricing_label TEXT DEFAULT 'Custom Enterprise',
      version TEXT DEFAULT 'v1.0',
      is_featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft')),
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      short_description TEXT NOT NULL,
      description TEXT DEFAULT '',
      icon TEXT DEFAULT 'Code2',
      features_json TEXT NOT NULL DEFAULT '[]',
      deliverables_json TEXT NOT NULL DEFAULT '[]',
      image TEXT DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      cover_image TEXT DEFAULT '',
      author_name TEXT NOT NULL DEFAULT 'NexaCore Editorial',
      author_role TEXT DEFAULT 'Engineering Team',
      author_avatar TEXT DEFAULT '',
      tags_json TEXT NOT NULL DEFAULT '[]',
      read_time INTEGER NOT NULL DEFAULT 4,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft')),
      published_at TEXT NOT NULL DEFAULT (datetime('now')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT DEFAULT '',
      company TEXT DEFAULT '',
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      avatar TEXT DEFAULT '',
      product_name TEXT DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      category TEXT DEFAULT 'General',
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'contact' CHECK(type IN ('contact', 'demo', 'product')),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      company TEXT DEFAULT '',
      product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
      product_name TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      source_page TEXT DEFAULT '/',
      status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new', 'contacted', 'qualified', 'closed')),
      notes TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS seo_meta (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      entity_type TEXT NOT NULL CHECK(entity_type IN ('page', 'product', 'blog', 'category', 'service')),
      entity_key TEXT NOT NULL,
      meta_title TEXT DEFAULT '',
      meta_description TEXT DEFAULT '',
      meta_keywords TEXT DEFAULT '',
      canonical_url TEXT DEFAULT '',
      og_title TEXT DEFAULT '',
      og_description TEXT DEFAULT '',
      og_image TEXT DEFAULT '',
      twitter_card TEXT NOT NULL DEFAULT 'summary_large_image',
      robots_index INTEGER NOT NULL DEFAULT 1,
      robots_follow INTEGER NOT NULL DEFAULT 1,
      focus_keyword TEXT DEFAULT '',
      schema_markup TEXT DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(entity_type, entity_key)
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
    CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
    CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
    CREATE INDEX IF NOT EXISTS idx_blogs_status ON blogs(status);
    CREATE INDEX IF NOT EXISTS idx_seo_lookup ON seo_meta(entity_type, entity_key);
    CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
  `);
}

function seedIfEmpty(db: DatabaseSync) {
  const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  if (userCount === 0) {
    const adminEmail = process.env.ADMIN_SEED_EMAIL || "admin@nexacore.io";
    const adminPassword = process.env.ADMIN_SEED_PASSWORD || "Admin@2026!";
    const insertUser = db.prepare(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)"
    );
    insertUser.run("Aarav Mehta (Admin)", adminEmail, hashPassword(adminPassword), "admin");
    insertUser.run("Editorial Team", "editor@nexacore.io", hashPassword("Editor@2026!"), "editor");
  }

  const settingCount = (db.prepare("SELECT COUNT(*) as c FROM site_settings").get() as { c: number }).c;
  if (settingCount === 0) {
    const insertSetting = db.prepare(
      "INSERT INTO site_settings (key, value_json) VALUES (?, ?)"
    );
    insertSetting.run("company_info", JSON.stringify(DEFAULT_COMPANY_INFO));
    insertSetting.run("navigation", JSON.stringify(DEFAULT_NAVIGATION));
    insertSetting.run("footer", JSON.stringify(DEFAULT_FOOTER));
    insertSetting.run("social_links", JSON.stringify(DEFAULT_SOCIAL_LINKS));
    insertSetting.run("home_content", JSON.stringify(DEFAULT_HOME_CONTENT));
    insertSetting.run("about_content", JSON.stringify(DEFAULT_ABOUT_CONTENT));
  }

  const categoryCount = (db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number }).c;
  const catIdBySlug = new Map<string, number>();

  if (categoryCount === 0) {
    const insertCat = db.prepare(
      "INSERT INTO categories (name, slug, type, description, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?)"
    );
    for (const c of SEED_CATEGORIES) {
      const info = insertCat.run(c.name, c.slug, c.type, c.description, c.icon, c.sort_order);
      catIdBySlug.set(c.slug, Number(info.lastInsertRowid));
    }
  } else {
    const existingCats = db.prepare("SELECT id, slug FROM categories").all() as { id: number; slug: string }[];
    for (const c of existingCats) catIdBySlug.set(c.slug, c.id);
  }

  const productCount = (db.prepare("SELECT COUNT(*) as c FROM products").get() as { c: number }).c;
  const prodIdBySlug = new Map<string, number>();

  if (productCount === 0) {
    const insertProd = db.prepare(`
      INSERT INTO products (
        name, slug, category_id, tagline, short_description, overview,
        banner_image, cover_image, gallery_json, features_json, modules_json,
        benefits_json, industries_json, technologies_json, faqs_json,
        live_demo_url, pricing_label, version, is_featured, status, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of SEED_PRODUCTS) {
      const info = insertProd.run(
        p.name,
        p.slug,
        catIdBySlug.get(p.category_slug) ?? null,
        p.tagline,
        p.short_description,
        p.overview,
        p.banner_image,
        p.cover_image,
        JSON.stringify(p.gallery),
        JSON.stringify(p.features),
        JSON.stringify(p.modules),
        JSON.stringify(p.benefits),
        JSON.stringify(p.industries),
        JSON.stringify(p.technologies),
        JSON.stringify(p.faqs),
        p.live_demo_url,
        p.pricing_label,
        p.version,
        p.is_featured ? 1 : 0,
        p.status,
        p.sort_order
      );
      prodIdBySlug.set(p.slug, Number(info.lastInsertRowid));
    }
  } else {
    const existingProds = db.prepare("SELECT id, slug FROM products").all() as { id: number; slug: string }[];
    for (const p of existingProds) prodIdBySlug.set(p.slug, p.id);
  }

  const serviceCount = (db.prepare("SELECT COUNT(*) as c FROM services").get() as { c: number }).c;
  if (serviceCount === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (
        title, slug, short_description, description, icon,
        features_json, deliverables_json, image, is_featured, sort_order, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of SEED_SERVICES) {
      insertService.run(
        s.title,
        s.slug,
        s.short_description,
        s.description,
        s.icon,
        JSON.stringify(s.features),
        JSON.stringify(s.deliverables),
        s.image,
        s.is_featured ? 1 : 0,
        s.sort_order,
        s.status
      );
    }
  }

  const blogCount = (db.prepare("SELECT COUNT(*) as c FROM blogs").get() as { c: number }).c;
  if (blogCount === 0) {
    const insertBlog = db.prepare(`
      INSERT INTO blogs (
        title, slug, category_id, excerpt, content, cover_image,
        author_name, author_role, author_avatar, tags_json, read_time, status, published_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const b of SEED_BLOGS) {
      insertBlog.run(
        b.title,
        b.slug,
        catIdBySlug.get(b.category_slug) ?? null,
        b.excerpt,
        b.content,
        b.cover_image,
        b.author_name,
        b.author_role,
        b.author_avatar,
        JSON.stringify(b.tags),
        b.read_time,
        b.status,
        b.published_at
      );
    }
  }

  const testCount = (db.prepare("SELECT COUNT(*) as c FROM testimonials").get() as { c: number }).c;
  if (testCount === 0) {
    const insertTest = db.prepare(`
      INSERT INTO testimonials (
        name, role, company, quote, rating, avatar, product_name, is_featured, sort_order, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const t of SEED_TESTIMONIALS) {
      insertTest.run(
        t.name,
        t.role,
        t.company,
        t.quote,
        t.rating,
        t.avatar,
        t.product_name,
        t.is_featured ? 1 : 0,
        t.sort_order,
        t.status
      );
    }
  }

  const faqCount = (db.prepare("SELECT COUNT(*) as c FROM faqs").get() as { c: number }).c;
  if (faqCount === 0) {
    const insertFaq = db.prepare(
      "INSERT INTO faqs (question, answer, category, sort_order, status) VALUES (?, ?, ?, ?, ?)"
    );
    for (const f of SEED_FAQS) {
      insertFaq.run(f.question, f.answer, f.category, f.sort_order, f.status);
    }
  }

  const enqCount = (db.prepare("SELECT COUNT(*) as c FROM enquiries").get() as { c: number }).c;
  if (enqCount === 0) {
    const insertEnq = db.prepare(`
      INSERT INTO enquiries (
        type, name, email, phone, company, product_id, product_name, subject, message, source_page, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const e of SEED_ENQUIRIES) {
      insertEnq.run(
        e.type,
        e.name,
        e.email,
        e.phone,
        e.company,
        e.product_slug ? prodIdBySlug.get(e.product_slug) ?? null : null,
        e.product_name,
        e.subject,
        e.message,
        e.source_page,
        e.status,
        e.notes
      );
    }
  }

  const seoCount = (db.prepare("SELECT COUNT(*) as c FROM seo_meta").get() as { c: number }).c;
  if (seoCount === 0) {
    const insertSeo = db.prepare(`
      INSERT OR IGNORE INTO seo_meta (
        entity_type, entity_key, meta_title, meta_description, meta_keywords,
        canonical_url, og_title, og_description, og_image, twitter_card,
        robots_index, robots_follow, focus_keyword, schema_markup
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const s of SEED_PAGE_SEO) {
      insertSeo.run(
        s.entity_type,
        s.entity_key,
        s.meta_title,
        s.meta_description,
        s.meta_keywords,
        s.canonical_url,
        s.og_title,
        s.og_description,
        s.og_image,
        s.twitter_card,
        s.robots_index ? 1 : 0,
        s.robots_follow ? 1 : 0,
        s.focus_keyword,
        s.schema_markup
      );
    }

    for (const p of SEED_PRODUCTS) {
      insertSeo.run(
        "product",
        p.slug,
        `${p.name} | ${p.tagline.slice(0, 34)} — NexaCore`,
        p.short_description.slice(0, 160),
        `${p.name}, ${p.category_slug.replace(/-/g, " ")}, ${p.industries.join(", ")}`,
        `/products/${p.slug}`,
        `${p.name} — ${p.tagline}`,
        p.short_description,
        p.cover_image,
        "summary_large_image",
        1,
        1,
        p.name.toLowerCase(),
        ""
      );
    }

    for (const b of SEED_BLOGS) {
      insertSeo.run(
        "blog",
        b.slug,
        `${b.title} | NexaCore Blog`,
        b.excerpt.slice(0, 160),
        b.tags.join(", "),
        `/blog/${b.slug}`,
        b.title,
        b.excerpt,
        b.cover_image,
        "summary_large_image",
        1,
        1,
        b.tags[0]?.toLowerCase() || "software engineering",
        ""
      );
    }

    for (const c of SEED_CATEGORIES) {
      insertSeo.run(
        "category",
        c.slug,
        `${c.name} | NexaCore Solutions`,
        c.description.slice(0, 160),
        `${c.name}, software solutions, NexaCore`,
        c.type === "product" ? `/products?category=${c.slug}` : `/blog?category=${c.slug}`,
        `${c.name} — NexaCore`,
        c.description,
        "/images/products/custom-solutions.png",
        "summary_large_image",
        1,
        1,
        c.name.toLowerCase(),
        ""
      );
    }
  }
}

export function getDb(): DatabaseSync {
  if (!globalForDb.__nexacoreDb) {
    globalForDb.__nexacoreDb = new DatabaseSync(getDatabasePath());
  }
  if (!globalForDb.__nexacoreInitialized) {
    initSchema(globalForDb.__nexacoreDb);
    seedIfEmpty(globalForDb.__nexacoreDb);
    globalForDb.__nexacoreInitialized = true;
  }
  return globalForDb.__nexacoreDb;
}
