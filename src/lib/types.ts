export type UserRole = "admin" | "editor";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  active: number;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  type: "product" | "blog";
  description: string;
  icon: string;
  sort_order: number;
  created_at: string;
  item_count?: number;
}

export interface ProductFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface ProductModule {
  name: string;
  description: string;
  highlights: string[];
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  category_id: number | null;
  category_name?: string;
  category_slug?: string;
  tagline: string;
  short_description: string;
  overview: string;
  banner_image: string;
  cover_image: string;
  gallery: string[];
  features: ProductFeature[];
  modules: ProductModule[];
  benefits: string[];
  industries: string[];
  technologies: string[];
  faqs: ProductFAQ[];
  live_demo_url: string;
  pricing_label: string;
  version: string;
  is_featured: boolean;
  status: "published" | "draft";
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  icon: string;
  features: string[];
  deliverables: string[];
  image: string;
  is_featured: boolean;
  sort_order: number;
  status: "published" | "draft";
  created_at: string;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  category_id: number | null;
  category_name?: string;
  category_slug?: string;
  excerpt: string;
  content: string;
  cover_image: string;
  author_name: string;
  author_role: string;
  author_avatar: string;
  tags: string[];
  read_time: number;
  status: "published" | "draft";
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
  product_name: string;
  is_featured: boolean;
  sort_order: number;
  status: "published" | "draft";
  created_at: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  status: "published" | "draft";
  created_at: string;
}

export interface Enquiry {
  id: number;
  type: "contact" | "demo" | "product";
  name: string;
  email: string;
  phone: string;
  company: string;
  product_id: number | null;
  product_name: string;
  subject: string;
  message: string;
  source_page: string;
  status: "new" | "contacted" | "qualified" | "closed";
  notes: string;
  created_at: string;
  updated_at: string;
}

export type SeoEntityType = "page" | "product" | "blog" | "category" | "service";

export interface SeoMeta {
  id?: number;
  entity_type: SeoEntityType;
  entity_key: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  canonical_url: string;
  og_title: string;
  og_description: string;
  og_image: string;
  twitter_card: "summary" | "summary_large_image";
  robots_index: boolean;
  robots_follow: boolean;
  focus_keyword: string;
  schema_markup: string;
  updated_at?: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  email: string;
  supportEmail: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;
  mapEmbedUrl: string;
  officeHours: string;
  logoText: string;
  logoAccent: string;
  foundedYear: string;
  responseTime: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterConfig {
  description: string;
  copyright: string;
  ctaHeading: string;
  ctaSubtext: string;
  columns: FooterColumn[];
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
  metric?: string;
}

export interface TechnologyItem {
  name: string;
  category: string;
  icon: string;
}

export interface IndustryItem {
  name: string;
  description: string;
  icon: string;
}

export interface HomeContent {
  heroBadge: string;
  heroHeading: string;
  heroSubtitle: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaHref: string;
  stats: StatItem[];
  whyChooseUs: WhyChooseItem[];
  technologies: TechnologyItem[];
  industries: IndustryItem[];
  ctaBanner: {
    badge: string;
    title: string;
    subtitle: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface JourneyItem {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin?: string;
}

export interface AboutContent {
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  mission: string;
  vision: string;
  values: { title: string; description: string; icon: string }[];
  journey: JourneyItem[];
  team: TeamMember[];
  bannerImage: string;
}

export interface SiteSettingsBundle {
  company_info: CompanyInfo;
  navigation: NavItem[];
  footer: FooterConfig;
  social_links: SocialLink[];
  home_content: HomeContent;
  about_content: AboutContent;
}
