# NexaCore — Enterprise Software Solutions Website

A premium, responsive, SEO-engineered Software Solutions Company Website built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, and an embedded **SQLite database** (`node:sqlite` — zero external DB server required).

## Key Features

### Public Website
- **Home Page (`/`)**: Animated hero (*"Transforming Ideas Into Powerful Digital Solutions"*), interactive multi-product glassmorphism dashboard mockup, counter-animated stats, featured products, services, why choose us, continuous technology marquee, industries, client testimonials, latest blogs, and CTA banner.
- **Products Catalog (`/products`)**: Category filter pills, live search, 3D tilt cards with View Details, Live Demo, and Enquiry modal.
- **Dynamic Product Detail Pages (`/products/[slug]`)**: Product banner, overview, features, modular architecture breakdown, interactive screenshot gallery lightbox, benefits, industries, tech stack, FAQs accordion, related products, and Request Demo form.
- **About Us (`/about`)**: Intro, mission & vision, interactive journey timeline, core values, and leadership team.
- **Services (`/services`)**: Custom Software, Web Development, Mobile Apps, UI/UX Design, ERP Development, and Digital Transformation.
- **Blog (`/blog` & `/blog/[slug]`)**: Search, category/tag filters, safe markdown rendering, author details, and related posts.
- **Contact (`/contact`)**: Validated contact form with honeypot spam protection & rate limiting, email/phone/address, embedded Google Maps, WhatsApp integration, and FAQs.

### Dynamic Admin Panel (`/admin`)
- Protected by **HTTP-only HMAC-SHA256 signed session cookies**, **scrypt password hashing** with per-user salts, and **RBAC** (`admin` / `editor`).
- **Default seeded credentials**:
  - **Admin**: `admin@nexacore.io` / `Admin@2026!`
  - **Editor**: `editor@nexacore.io` / `Editor@2026!`
  *(Override using `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` in `.env` before first run.)*
- **Modules**: Dashboard Analytics, Products CRUD (+ image upload & feature builder), Categories, Services, Blog Posts, Testimonials, FAQs, Enquiries Pipeline, **Dynamic SEO Manager**, Page Content Editor, and Navigation / Footer / Social / Company Settings.

### Dynamic SEO Management (`/admin/seo`)
Every page, product, blog post, and category stores independent SEO records in SQLite:
- Meta Title, Meta Description, Meta Keywords, Canonical URL, Focus Keyword
- Open Graph Title, Description, Image & Twitter Card
- Robots Index/Noindex & Follow/Nofollow
- Optional custom JSON-LD Schema Markup
- Live Google SERP preview, Social preview, and SEO readiness score (0–100%)
- Automatic dynamic `/sitemap.xml`, `/robots.txt`, and structured data (`Organization`, `SoftwareApplication`, `FAQPage`, `Article`, `BreadcrumbList`).

## Running Locally

```bash
npm install
npm run dev      # Development server at http://localhost:3000
npm run build    # Production build
npm run start    # Production server
```

## Notes
- The SQLite database is automatically created and seeded with realistic demo content on first run at `data/nexacore.db`.
- Uploaded images are validated (MIME type, magic bytes, 5MB cap) and served from `/api/uploads/[filename]`.
