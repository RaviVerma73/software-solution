import type {
  AboutContent,
  CompanyInfo,
  FooterConfig,
  HomeContent,
  NavItem,
  SocialLink,
} from "./types";

export const DEFAULT_COMPANY_INFO: CompanyInfo = {
  name: "NexaCore",
  legalName: "NexaCore Technologies Pvt. Ltd.",
  tagline: "Enterprise Software, Cloud Platforms & Digital Product Engineering",
  email: "hello@nexacore.io",
  supportEmail: "support@nexacore.io",
  phone: "+1 (415) 890-4420",
  whatsapp: "+14158904420",
  address: "548 Market Street, Suite 42100",
  city: "San Francisco, CA",
  country: "United States",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086438509427!2d-122.4013895!3d37.789738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858062a3e8b7a5%3A0x1234567890abcdef!2s548%20Market%20St%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000",
  officeHours: "Mon – Fri: 9:00 AM – 7:00 PM (IST / PST Support)",
  logoText: "Nexa",
  logoAccent: "Core",
  foundedYear: "2018",
  responseTime: "< 2 Hours",
};

export const DEFAULT_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://linkedin.com/company/nexacore", handle: "@nexacore" },
  { platform: "X", url: "https://x.com/nexacore", handle: "@nexacore" },
  { platform: "GitHub", url: "https://github.com/nexacore", handle: "nexacore" },
  { platform: "YouTube", url: "https://youtube.com/@nexacore", handle: "@nexacore" },
];

export const DEFAULT_FOOTER: FooterConfig = {
  description:
    "We design, engineer, and scale mission-critical SaaS platforms, enterprise ERPs, and custom digital products trusted by forward-thinking organizations worldwide.",
  copyright: "© {year} NexaCore Technologies. All rights reserved.",
  ctaHeading: "Ready to accelerate your digital roadmap?",
  ctaSubtext:
    "Schedule a personalized architecture & product demo with our senior engineering team.",
  columns: [
    {
      title: "Products",
      links: [
        { label: "EduSphere School ERP", href: "/products/edusphere-erp" },
        { label: "TalentPulse HRMS", href: "/products/talentpulse-hrms" },
        { label: "SoundBridge Music", href: "/products/soundbridge-music-distribution" },
        { label: "PipelineIQ CRM", href: "/products/pipelineiq-crm" },
        { label: "LedgerFlow Billing", href: "/products/ledgerflow-billing-inventory" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Custom Software", href: "/services#custom-software-development" },
        { label: "Web Development", href: "/services#web-development" },
        { label: "Mobile Apps", href: "/services#mobile-app-development" },
        { label: "UI/UX Design", href: "/services#ui-ux-design" },
        { label: "ERP Development", href: "/services#erp-development" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "All Products", href: "/products" },
        { label: "Insights & Blog", href: "/blog" },
        { label: "Contact Us", href: "/contact" },
        { label: "Admin Console", href: "/admin" },
      ],
    },
  ],
};

export const DEFAULT_HOME_CONTENT: HomeContent = {
  heroBadge: "Enterprise SaaS & Custom Product Engineering",
  heroHeading: "Transforming Ideas Into Powerful Digital Solutions",
  heroSubtitle:
    "We build intelligent ERP platforms, cloud-native SaaS products, and bespoke enterprise software that automate operations, unlock revenue, and scale globally with zero friction.",
  heroPrimaryCtaLabel: "Explore Our Products",
  heroPrimaryCtaHref: "/products",
  heroSecondaryCtaLabel: "Get Free Consultation",
  heroSecondaryCtaHref: "/contact",
  stats: [
    { value: 240, suffix: "+", label: "Enterprise Deployments", detail: "Active global installations" },
    { value: 99, suffix: ".9%", label: "Platform Uptime SLA", detail: "Multi-region cloud reliability" },
    { value: 48, suffix: "+", label: "Senior Engineers & Designers", detail: "Full-stack product specialists" },
    { value: 18, suffix: "+", label: "Countries Served", detail: "Across North America, EU & APAC" },
  ],
  whyChooseUs: [
    {
      title: "Architecture Built to Scale",
      description:
        "Cloud-native microservices, clean API contracts, and optimized database topologies engineered for millions of transactions without performance decay.",
      icon: "Cpu",
      metric: "10x",
    },
    {
      title: "Security & Compliance First",
      description:
        "End-to-end encryption, role-based access control, audit logging, and OWASP-hardened delivery protecting mission-critical enterprise data.",
      icon: "ShieldCheck",
      metric: "SOC2",
    },
    {
      title: "Rapid Product Delivery",
      description:
        "Iterative agile sprints with automated CI/CD pipelines, weekly live previews, and transparent milestone tracking from discovery to launch.",
      icon: "Rocket",
      metric: "3x",
    },
    {
      title: "Design That Drives Adoption",
      description:
        "Research-backed UI/UX systems with glassmorphic precision, responsive layouts, and accessible interactions teams genuinely love using.",
      icon: "Sparkles",
      metric: "98%",
    },
    {
      title: "Dedicated Lifecycle Support",
      description:
        "From staff onboarding and legacy migration to 24/7 SRE monitoring and continuous feature evolution, we stay invested post-launch.",
      icon: "Headphones",
      metric: "24/7",
    },
    {
      title: "SEO & Performance Engineered",
      description:
        "Sub-second page speeds, Core Web Vitals tuning, structured data, and dynamic CMS/SEO tooling built directly into every web product.",
      icon: "Gauge",
      metric: "99+",
    },
  ],
  technologies: [
    { name: "Next.js", category: "Frontend", icon: "Globe" },
    { name: "React", category: "Frontend", icon: "Atom" },
    { name: "TypeScript", category: "Language", icon: "FileCode2" },
    { name: "Tailwind CSS", category: "UI System", icon: "Palette" },
    { name: "Node.js", category: "Backend", icon: "Server" },
    { name: "Python & FastAPI", category: "AI / API", icon: "Terminal" },
    { name: "PostgreSQL", category: "Database", icon: "Database" },
    { name: "Redis", category: "Caching", icon: "Zap" },
    { name: "Flutter", category: "Mobile", icon: "Smartphone" },
    { name: "React Native", category: "Mobile", icon: "TabletSmartphone" },
    { name: "AWS & Azure", category: "Cloud", icon: "Cloud" },
    { name: "Docker & Kubernetes", category: "DevOps", icon: "Container" },
  ],
  industries: [
    {
      name: "Education & EdTech",
      description: "Automated campus ERPs, LMS portals, smart fee billing, and parent communication hubs.",
      icon: "GraduationCap",
    },
    {
      name: "Media & Music Tech",
      description: "Global DSP distribution, royalty accounting engines, rights management, and artist analytics.",
      icon: "Music2",
    },
    {
      name: "Enterprise & HR Ops",
      description: "Unified HRMS, payroll compliance, recruitment pipelines, and workforce intelligence.",
      icon: "Users",
    },
    {
      name: "Retail & Distribution",
      description: "Multi-warehouse inventory, GST/VAT invoicing, POS syncing, and demand forecasting.",
      icon: "ShoppingBag",
    },
    {
      name: "FinTech & B2B SaaS",
      description: "Subscription billing, automated reconciliation, multi-tenant dashboards, and API gateways.",
      icon: "Landmark",
    },
    {
      name: "Healthcare & Logistics",
      description: "HIPAA-ready patient portals, fleet telemetry, scheduling automation, and real-time reporting.",
      icon: "HeartPulse",
    },
  ],
  ctaBanner: {
    badge: "Start Your Digital Transformation",
    title: "Let's Build Your Next Category-Defining Software Product",
    subtitle:
      "Whether you want to deploy one of our ready-to-scale enterprise platforms or engineer a custom solution from the ground up, our architects are ready.",
    primaryLabel: "Request Free Consultation",
    primaryHref: "/contact",
    secondaryLabel: "Browse Software Suite",
    secondaryHref: "/products",
  },
};

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  heroTitle: "Engineering Software That Powers Modern Enterprises",
  heroSubtitle:
    "Since 2018, NexaCore has partnered with ambitious founders, schools, labels, and global enterprises to replace brittle legacy workflows with elegant, high-velocity software.",
  intro:
    "Founded by systems architects and product designers obsessed with craft, NexaCore operates at the intersection of deep engineering rigor and intuitive SaaS design. Every product in our catalog is battle-tested in production across multiple continents, backed by modular APIs, automated deployments, and responsive human support.",
  mission:
    "To empower organizations of every scale with reliable, intelligent, and beautifully crafted software platforms that eliminate operational friction and unlock measurable growth.",
  vision:
    "To become the world's most trusted software engineering partner for vertical SaaS products, enterprise ERP ecosystems, and AI-enabled digital transformation.",
  bannerImage: "/images/products/custom-solutions.jpg",
  values: [
    {
      title: "Engineering Excellence",
      description: "We write clean, maintainable, type-safe software designed to outlast hype cycles.",
      icon: "Code2",
    },
    {
      title: "Radical Ownership",
      description: "Every product ships with clear SLAs, transparent roadmaps, and accountability for business outcomes.",
      icon: "Target",
    },
    {
      title: "Customer Obsession",
      description: "Real workflows shape our roadmap—from frontline operators to executive dashboards.",
      icon: "HeartHandshake",
    },
    {
      title: "Security by Design",
      description: "Privacy, role-based access, and data resilience are embedded at line one—never bolted on later.",
      icon: "Lock",
    },
  ],
  journey: [
    {
      year: "2018",
      title: "Foundation & First Enterprise Launch",
      description:
        "Started as a focused engineering studio delivering custom web platforms and ERP integrations for regional enterprises.",
    },
    {
      year: "2020",
      title: "EduSphere ERP & Cloud Pivot",
      description:
        "Launched our flagship School ERP platform, rapidly onboarding 60+ academic institutions during the shift to digital campuses.",
    },
    {
      year: "2022",
      title: "HRMS, CRM & Global Expansion",
      description:
        "Released TalentPulse HRMS and PipelineIQ CRM while expanding engineering hubs and serving customers across 12 countries.",
    },
    {
      year: "2024",
      title: "SoundBridge & Multi-Tenant Scale",
      description:
        "Unveiled SoundBridge Music Distribution with automated DSP delivery and royalty analytics, surpassing 240+ enterprise deployments.",
    },
    {
      year: "2026",
      title: "AI-Native Next-Gen Suite",
      description:
        "Integrating predictive forecasting, dynamic SEO intelligence, and autonomous workflow copilots across the entire NexaCore product suite.",
    },
  ],
  team: [
    {
      name: "Aarav Mehta",
      role: "Founder & Chief Executive Officer",
      bio: "14+ years architecting multi-tenant SaaS platforms and leading global enterprise software transformations.",
      avatar: "",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Elena Rostova",
      role: "Chief Technology Officer",
      bio: "Distributed systems specialist passionate about cloud resilience, high-throughput APIs, and zero-downtime deployments.",
      avatar: "",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Daniel Kim",
      role: "VP of Product & UX Design",
      bio: "Leads design systems and human-centered product research across our ERP, CRM, and media technology platforms.",
      avatar: "",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Priya Nair",
      role: "Head of Engineering Delivery",
      bio: "Drives agile execution, automated QA, and customer onboarding for enterprise rollouts across 18+ countries.",
      avatar: "",
      linkedin: "https://linkedin.com",
    },
  ],
};

export const SEED_CATEGORIES = [
  {
    name: "School ERP Software",
    slug: "school-erp-software",
    type: "product",
    description: "End-to-end campus automation, admissions, attendance, LMS, exams, and fee management.",
    icon: "GraduationCap",
    sort_order: 1,
  },
  {
    name: "HRMS Software",
    slug: "hrms-software",
    type: "product",
    description: "Modern workforce management, automated payroll, recruitment, and performance tracking.",
    icon: "Users",
  sort_order: 2,
  },
  {
    name: "Music Distribution Platform",
    slug: "music-distribution-platform",
    type: "product",
    description: "Global DSP delivery, catalog rights management, ISRC generation, and royalty payouts.",
    icon: "Music2",
    sort_order: 3,
  },
  {
    name: "CRM Software",
    slug: "crm-software",
    type: "product",
    description: "AI-assisted sales pipelines, omnichannel lead capture, and customer lifecycle automation.",
    icon: "TrendingUp",
    sort_order: 4,
  },
  {
    name: "Billing & Inventory Software",
    slug: "billing-inventory-software",
    type: "product",
    description: "Smart invoicing, GST/VAT tax compliance, barcode inventory, and multi-warehouse sync.",
    icon: "Receipt",
    sort_order: 5,
  },
  {
    name: "Custom Software Solutions",
    slug: "custom-software-solutions",
    type: "product",
    description: "Tailored web, mobile, cloud, and API platforms engineered for unique business models.",
    icon: "Cpu",
    sort_order: 6,
  },
  {
    name: "Engineering & Architecture",
    slug: "engineering-architecture",
    type: "blog",
    description: "Deep dives into Next.js, distributed systems, cloud scalability, and software security.",
    icon: "Code2",
    sort_order: 1,
  },
  {
    name: "SaaS & Product Strategy",
    slug: "saas-product-strategy",
    type: "blog",
    description: "Insights on building, pricing, and scaling vertical SaaS and ERP platforms.",
    icon: "Rocket",
    sort_order: 2,
  },
  {
    name: "SEO & Digital Growth",
    slug: "seo-digital-growth",
    type: "blog",
    description: "Technical SEO, Core Web Vitals, structured data, and B2B lead generation playbooks.",
    icon: "Search",
    sort_order: 3,
  },
] as const;

export const SEED_PRODUCTS = [
  {
    name: "EduSphere ERP",
    slug: "edusphere-erp",
    category_slug: "school-erp-software",
    tagline: "Unified Cloud Campus Operating System for Modern Schools & Colleges",
    short_description:
      "Automate admissions, biometric attendance, timetable scheduling, online exams, fee billing, transport GPS, and parent communication from one intelligent dashboard.",
    overview:
      "EduSphere ERP transforms fragmented school administration into a connected digital campus. Designed for K–12 schools, international academies, and multi-branch college groups, it streamlines every academic and financial touchpoint while giving parents, teachers, and principals real-time clarity across web and mobile apps.\n\nWith automated fee reminders, instant digital report cards, role-based portals, and multi-campus analytics, institutions reduce manual paperwork by up to 78% within their first semester.",
    banner_image: "/images/products/school-erp.jpg",
    cover_image: "/images/products/school-erp.jpg",
    gallery: [
      "/images/products/school-erp.jpg",
      "/images/products/custom-solutions.jpg",
      "/images/products/hrms-suite.jpg",
    ],
    features: [
      { title: "Online Admissions & CRM", description: "Paperless inquiry funnels, document verification, entrance scheduling, and instant enrollment.", icon: "UserPlus" },
      { title: "Smart Attendance & Biometrics", description: "RFID/biometric sync with automated SMS, email, and WhatsApp alerts for absentee notifications.", icon: "CalendarCheck" },
      { title: "Automated Fee & Accounting", description: "Online payment gateways, installment schedules, late-fee automation, scholarships, and tax-ready ledgers.", icon: "CreditCard" },
      { title: "Examinations & Report Cards", description: "Custom grading rubrics, CBSE/ICSE/IB templates, GPA analytics, and one-click PDF report cards.", icon: "Award" },
      { title: "Parent & Student Mobile Apps", description: "Real-time homework updates, live bus GPS tracking, fee receipts, notices, and teacher chat.", icon: "Smartphone" },
      { title: "Multi-Branch Analytics", description: "Executive dashboards comparing admissions, fee collection, and academic KPIs across campuses.", icon: "BarChart3" },
    ],
    modules: [
      {
        name: "Academic Core & LMS",
        description: "Centralized curriculum delivery, lesson plans, assignments, and live virtual classrooms.",
        highlights: ["Timetable Auto-Generator", "Homework & Submission Tracker", "Digital Library & e-Resources", "Online Quiz Engine"],
      },
      {
        name: "Finance & Fee Engine",
        description: "Complete tuition lifecycle from invoice generation to bank reconciliation.",
        highlights: ["Razorpay / Stripe / UPI Integration", "Auto Late-Fee Rules", "Concession & Scholarship Matrix", "Expense & Vendor Ledger"],
      },
      {
        name: "Campus Operations",
        description: "Keep transport, hostel, inventory, and visitor security running like clockwork.",
        highlights: ["Live Transport GPS Tracking", "Hostel Room Allocation", "Front-Desk Visitor Logs", "Asset & Inventory Register"],
      },
      {
        name: "Staff Payroll & HR",
        description: "Manage faculty schedules, substitute assignments, leaves, and monthly salary slips.",
        highlights: ["Leave Approval Workflows", "Biometric Shift Sync", "Automated Payslips", "Teacher Performance Reviews"],
      },
    ],
    benefits: [
      "Cut administrative paperwork and manual reconciliation time by 78%.",
      "Boost on-time fee collection with automated omnichannel reminders.",
      "Increase parent satisfaction with real-time transparency and mobile access.",
      "Role-based security ensuring strict privacy of student and financial data.",
      "Effortless multi-campus scaling with unified executive reporting.",
    ],
    industries: ["K-12 Schools", "International Academies", "Colleges & Universities", "Coaching Institutes"],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Flutter", "AWS"],
    faqs: [
      {
        question: "Can EduSphere ERP manage multiple school branches under one admin login?",
        answer: "Yes. EduSphere is natively multi-campus, letting directors switch between branches or view consolidated admissions, attendance, and revenue analytics.",
      },
      {
        question: "Does it support online fee payments and automatic receipt generation?",
        answer: "Absolutely. Parents can pay securely via cards, UPI, net banking, or wallets, and instant PDF receipts sync directly to the accounting ledger.",
      },
      {
        question: "How long does onboarding and legacy data migration take?",
        answer: "Most institutions go live within 10 to 14 days, including spreadsheet data import, staff training, and custom grading template setup.",
      },
    ],
    live_demo_url: "https://demo.nexacore.io/edusphere",
    pricing_label: "Starting $199/mo per campus",
    version: "v4.2 Enterprise",
    is_featured: true,
    status: "published",
    sort_order: 1,
  },
  {
    name: "TalentPulse HRMS",
    slug: "talentpulse-hrms",
    category_slug: "hrms-software",
    tagline: "Intelligent Workforce, Payroll & People Operations Suite",
    short_description:
      "Streamline hiring, onboarding, shift scheduling, biometric attendance, statutory payroll, OKRs, and employee self-service in one unified cloud HR platform.",
    overview:
      "TalentPulse HRMS eliminates disconnected spreadsheets and manual payroll anxiety. Built for fast-growing startups and distributed enterprises, it delivers compliant multi-country payroll, intuitive self-service portals, automated onboarding journeys, and actionable attrition analytics.\n\nEmployees can clock in, request leaves, download tax slips, submit expense claims, and track quarterly OKRs from any device while HR teams gain full auditability.",
    banner_image: "/images/products/hrms-suite.jpg",
    cover_image: "/images/products/hrms-suite.jpg",
    gallery: [
      "/images/products/hrms-suite.jpg",
      "/images/products/crm-pro.jpg",
      "/images/products/custom-solutions.jpg",
    ],
    features: [
      { title: "One-Click Compliant Payroll", description: "Automated salary runs, statutory deductions, tax declarations, reimbursements, and direct bank export.", icon: "Wallet" },
      { title: "ATS & Smart Hiring", description: "Career portals, resume parsing, interview scorecards, automated offer letters, and e-signatures.", icon: "Briefcase" },
      { title: "Geo-Fenced & Biometric Attendance", description: "Flexible shifts, hybrid work policies, overtime rules, and seamless device synchronization.", icon: "Clock" },
      { title: "OKRs & 360° Performance", description: "Goal cascades, continuous feedback, appraisal cycles, and competency heatmaps.", icon: "Target" },
      { title: "Employee Self-Service Portal", description: "Empower staff to update KYC, apply for leave, track claims, and download payslips 24/7.", icon: "UserCheck" },
      { title: "People Analytics & Reports", description: "Headcount trends, payroll forecasting, leave liability, and retention dashboards.", icon: "PieChart" },
    ],
    modules: [
      {
        name: "Core HR & Employee Directory",
        description: "Single source of truth for org charts, documents, assets, and policy acknowledgements.",
        highlights: ["Dynamic Org Chart", "Encrypted Document Vault", "Asset Assignment Tracking", "Custom Letter Templates"],
      },
      {
        name: "Payroll & Expense Engine",
        description: "Zero-error salary disbursement with built-in tax compliance and approval chains.",
        highlights: ["Multi-Currency Support", "Automated Tax Slabs", "Receipt OCR Claims", "Payslip PDF & Email Dispatch"],
      },
      {
        name: "Talent Acquisition",
        description: "Move top candidates from application to onboarding twice as fast.",
        highlights: ["Branded Careers Page", "Kanban Hiring Pipeline", "Panel Interview Scheduling", "Digital Offer Acceptance"],
      },
      {
        name: "Engagement & Growth",
        description: "Retain high performers with transparent feedback loops and learning goals.",
        highlights: ["Pulse Surveys", "OKR Progress Rings", "Appraisal Calibration", "Exit Interview Analytics"],
      },
    ],
    benefits: [
      "Process accurate monthly payroll in under 15 minutes.",
      "Eliminate attendance disputes with transparent shift and leave logs.",
      "Accelerate time-to-hire by 45% using automated recruiting workflows.",
      "Ensure complete audit trails for labor law and financial compliance.",
    ],
    industries: ["IT & SaaS", "Manufacturing", "Retail Chains", "Healthcare", "Consulting Agencies"],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    faqs: [
      {
        question: "Can TalentPulse integrate with our existing biometric attendance machines?",
        answer: "Yes. We provide plug-and-play connectors for ZKTeco, eSSL, Matrix, and REST-webhook biometric hardware.",
      },
      {
        question: "Does it handle remote teams across multiple time zones and tax rules?",
        answer: "Yes. Assign localized holiday calendars, shifts, currencies, and pay structures per entity or branch.",
      },
    ],
    live_demo_url: "https://demo.nexacore.io/talentpulse",
    pricing_label: "Starting $4/employee/mo",
    version: "v3.8 Enterprise",
    is_featured: true,
    status: "published",
    sort_order: 2,
  },
  {
    name: "SoundBridge Distribution",
    slug: "soundbridge-music-distribution",
    category_slug: "music-distribution-platform",
    tagline: "Global Music Distribution, Rights Management & Royalty Engine",
    short_description:
      "Launch releases to 150+ streaming platforms including Spotify, Apple Music, and YouTube Music with automated DDEX delivery, ISRC/UPC minting, and split royalty payouts.",
    overview:
      "SoundBridge empowers independent record labels, aggregators, and artist collectives to operate like a global music distributor under their own brand. From metadata QC and automated cover-art validation to DDEX ERN 4.3 delivery and real-time streaming analytics, every stage of the release pipeline is automated.\n\nIts precision accounting engine ingests DSR royalty reports from DSPs, calculates multi-party splits, manages recoupable advances, and triggers instant artist payouts via Stripe, PayPal, or wire.",
    banner_image: "/images/products/music-distribution.jpg",
    cover_image: "/images/products/music-distribution.jpg",
    gallery: [
      "/images/products/music-distribution.jpg",
      "/images/products/custom-solutions.jpg",
      "/images/products/billing-inventory.jpg",
    ],
    features: [
      { title: "150+ Global DSP Delivery", description: "Automated DDEX delivery to Spotify, Apple Music, Amazon, TikTok, Instagram, Deezer, and YouTube.", icon: "Radio" },
      { title: "Metadata QC & ISRC Automation", description: "Smart validation catches formatting errors before ingestion and automatically mints ISRC/UPC codes.", icon: "CheckCircle2" },
      { title: "Split Royalty Accounting", description: "Ingest DSP statements, calculate artist/producer splits, track advances, and generate transparent statements.", icon: "Coins" },
      { title: "YouTube Content ID & Rights", description: "Claim user-generated audio across platforms, track UGC revenue, and manage territorial rights.", icon: "Shield" },
      { title: "White-Label Artist Portal", description: "Give every artist a sleek dashboard for uploading masters, viewing daily streams, and requesting payouts.", icon: "Disc3" },
      { title: "Pre-Save & Smart Links", description: "Generate SEO-ready release landing pages and fan pre-save campaigns automatically upon approval.", icon: "Link2" },
    ],
    modules: [
      {
        name: "Release & Catalog Builder",
        description: "Effortless single, EP, and album ingestion with audio fingerprinting and artwork checks.",
        highlights: ["WAV/FLAC Auto-Transcoding", "Multi-Language Metadata", "Scheduled Release Dates", "Takedown & Update Sync"],
      },
      {
        name: "Royalty & Payout Ledger",
        description: "Institutional-grade financial engine designed for thousands of artist wallets.",
        highlights: ["DSR Statement Parser", "Recoupment & Splits", "Minimum Threshold Payouts", "Tax Form W-8/W-9 Vault"],
      },
      {
        name: "Analytics & Trend Radar",
        description: "Granular insights by DSP, territory, playlist, track, and revenue source.",
        highlights: ["Daily Stream Forecasting", "Top Country Heatmaps", "CSV/PDF Export Reports", "Label Executive Rollups"],
      },
    ],
    benefits: [
      "White-label your own music distribution brand in weeks, not years.",
      "Eliminate manual royalty spreadsheet errors and build artist trust.",
      "Cut release QC turnaround time by 70% with automated validations.",
      "Scale effortlessly from 100 tracks to multi-million catalog volumes.",
    ],
    industries: ["Record Labels", "Music Aggregators", "Artist Management", "Audio Publishing Houses"],
    technologies: ["Next.js", "TypeScript", "Python", "PostgreSQL", "AWS S3", "Redis"],
    faqs: [
      {
        question: "Is SoundBridge completely white-labeled with our custom domain and branding?",
        answer: "Yes. Deploy your custom logo, color system, domain, transactional emails, and pricing plans directly from the admin panel.",
      },
      {
        question: "How are artist royalty splits calculated and paid?",
        answer: "Configure percentage splits per release or track, ingest monthly DSP reports, and approve automated artist payout batches in one click.",
      },
    ],
    live_demo_url: "https://demo.nexacore.io/soundbridge",
    pricing_label: "Custom Label & SaaS Licensing",
    version: "v5.0 Enterprise",
    is_featured: true,
    status: "published",
    sort_order: 3,
  },
  {
    name: "PipelineIQ CRM",
    slug: "pipelineiq-crm",
    category_slug: "crm-software",
    tagline: "High-Velocity Sales Pipeline, Lead Intelligence & Customer Automation",
    short_description:
      "Capture every lead across web, WhatsApp, and email, automate follow-ups, visualize revenue forecasts, and close deals faster with a beautifully fast CRM.",
    overview:
      "PipelineIQ CRM is engineered for teams that outgrew bloated, slow legacy CRMs. With lightning-fast Kanban deal boards, two-way email & WhatsApp sync, automated lead routing, and real-time conversion analytics, sales reps spend less time logging data and more time winning deals.",
    banner_image: "/images/products/crm-pro.jpg",
    cover_image: "/images/products/crm-pro.jpg",
    gallery: [
      "/images/products/crm-pro.jpg",
      "/images/products/billing-inventory.jpg",
      "/images/products/hrms-suite.jpg",
    ],
    features: [
      { title: "Omnichannel Lead Capture", description: "Auto-sync website forms, Meta/Google ads, WhatsApp inquiries, and inbound emails into one inbox.", icon: "Inbox" },
      { title: "Visual Drag-Drop Pipelines", description: "Customize deal stages, probability weighting, automated task triggers, and bottleneck alerts.", icon: "Kanban" },
      { title: "Automated Follow-Up Sequences", description: "Trigger personalized email and WhatsApp cadences based on prospect activity and deal stage.", icon: "Send" },
      { title: "Quotes, Proposals & Invoices", description: "Send branded quotations with e-signature approval and convert won deals to invoices instantly.", icon: "FileSignature" },
      { title: "Revenue Forecasting", description: "Monitor rep quotas, pipeline velocity, win-loss ratios, and quarterly forecast accuracy.", icon: "TrendingUp" },
      { title: "Granular Team Permissions", description: "Territory hierarchies, role visibility, audit trails, and instant manager call coaching logs.", icon: "KeyRound" },
    ],
    modules: [
      {
        name: "Lead & Contact Intelligence",
        description: "360-degree prospect timeline capturing every call, email, note, and document.",
        highlights: ["Auto Duplicate Detection", "Lead Scoring Rules", "Custom Fields & Tags", "Source ROI Attribution"],
      },
      {
        name: "Deal & Quotation Engine",
        description: "Standardize pricing approvals and speed up closing cycles.",
        highlights: ["Multi-Pipeline Support", "Branded PDF Quotations", "Discount Approval Flows", "Renewal Reminders"],
      },
      {
        name: "Workflow Automation",
        description: "Build if/then sales playbooks with zero code.",
        highlights: ["Round-Robin Assignment", "SLA Escalation Alerts", "Webhook & Zapier Triggers", "Automated Follow-up Tasks"],
      },
    ],
    benefits: [
      "Increase lead-to-close conversion rates by up to 34%.",
      "Eliminate missed follow-ups with automated SLA reminders.",
      "Achieve crystal-clear revenue visibility across every sales rep.",
      "Zero learning curve—reps adopt PipelineIQ in a single afternoon.",
    ],
    industries: ["B2B SaaS", "Real Estate", "Digital Agencies", "Education Counseling", "Manufacturing Sales"],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Redis", "TypeScript"],
    faqs: [
      {
        question: "Can PipelineIQ connect directly with our website contact forms and WhatsApp?",
        answer: "Yes. Built-in webhooks and WhatsApp Business API integration turn incoming messages into assigned leads instantaneously.",
      },
    ],
    live_demo_url: "https://demo.nexacore.io/pipelineiq",
    pricing_label: "Starting $29/seat/mo",
    version: "v3.4 Cloud",
    is_featured: true,
    status: "published",
    sort_order: 4,
  },
  {
    name: "LedgerFlow Billing & Inventory",
    slug: "ledgerflow-billing-inventory",
    category_slug: "billing-inventory-software",
    tagline: "Smart GST/VAT Invoicing, Multi-Warehouse Inventory & POS Control",
    short_description:
      "Generate compliant invoices in seconds, track real-time stock across warehouses, automate purchase orders, scan barcodes, and monitor live profit margins.",
    overview:
      "LedgerFlow unifies billing, accounting, and smart warehouse operations for growing retailers, wholesalers, and distributors. Stop losing margin to stockouts, dead inventory, or manual billing errors—get live SKU-level visibility, automated reorder alerts, and instant financial statements in one fast cloud workspace.",
    banner_image: "/images/products/billing-inventory.jpg",
    cover_image: "/images/products/billing-inventory.jpg",
    gallery: [
      "/images/products/billing-inventory.jpg",
      "/images/products/crm-pro.jpg",
      "/images/products/custom-solutions.jpg",
    ],
    features: [
      { title: "Instant Compliant Invoicing", description: "Tax-ready GST/VAT invoices, recurring subscriptions, credit notes, and WhatsApp PDF sharing.", icon: "Receipt" },
      { title: "Multi-Warehouse Stock Sync", description: "Real-time SKU balances, batch/expiry tracking, serial numbers, and inter-branch transfers.", icon: "Warehouse" },
      { title: "Barcode & Fast POS Mode", description: "Keyboard-first checkout supporting barcode scanners, thermal printers, and split payments.", icon: "ScanLine" },
      { title: "Automated Purchase Orders", description: "Trigger low-stock reorder suggestions, compare vendor pricing, and reconcile GRNs effortlessly.", icon: "Truck" },
      { title: "Profit & Tax Analytics", description: "Live margin reports by SKU, customer aging summaries, cashflow charts, and tax-filing exports.", icon: "LineChart" },
      { title: "Offline-Resilient Cloud Sync", description: "Keep counters billing smoothly even during brief internet outages with automatic cloud recovery.", icon: "CloudCog" },
    ],
    modules: [
      {
        name: "Sales, Billing & POS",
        description: "Accelerate billing counters and B2B wholesale invoicing.",
        highlights: ["Custom Invoice Themes", "Partial & Advance Payments", "Automated Payment Links", "Return & Credit Notes"],
      },
      {
        name: "Inventory & Procurement",
        description: "Complete control over stock movement from supplier to customer.",
        highlights: ["Low-Stock Threshold Alerts", "Batch & Expiry Management", "Vendor Ledger & POs", "Stock Audit Adjustments"],
      },
      {
        name: "Financial Reporting",
        description: "Accountant-ready books updated with every single transaction.",
        highlights: ["P&L and Balance Sheet", "Receivables Aging", "HSN / Tax Summaries", "Excel & Tally Exports"],
      },
    ],
    benefits: [
      "Prevent revenue loss from stockouts with predictive reorder points.",
      "Cut monthly tax reconciliation hours by over 80%.",
      "Track true SKU-level profitability across every store and warehouse.",
      "Onboard cashiers and warehouse staff with minimal training.",
    ],
    industries: ["Retail & Supermarkets", "Wholesale Distribution", "E-Commerce Fulfillment", "Pharmacy & FMCG"],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "PWA"],
    faqs: [
      {
        question: "Does LedgerFlow support barcode scanning and thermal receipt printers?",
        answer: "Yes. USB/Bluetooth barcode scanners and 58mm/80mm thermal printers work seamlessly right out of the browser.",
      },
    ],
    live_demo_url: "https://demo.nexacore.io/ledgerflow",
    pricing_label: "Starting $49/mo",
    version: "v2.9 Pro",
    is_featured: true,
    status: "published",
    sort_order: 5,
  },
  {
    name: "NexaForge Custom Suite",
    slug: "nexaforge-custom-software",
    category_slug: "custom-software-solutions",
    tagline: "Bespoke Enterprise Platforms, Cloud APIs & AI-Powered Web/Mobile Apps",
    short_description:
      "Partner with our dedicated senior engineering pods to architect, design, launch, and scale tailor-made SaaS platforms, internal portals, and digital ecosystems.",
    overview:
      "When off-the-shelf software forces costly workarounds, NexaForge delivers precision-engineered systems tailored to your competitive advantage. From technical discovery workshops and Figma prototypes to scalable cloud infrastructure and automated QA, we own the entire engineering lifecycle.\n\nWe specialize in complex multi-tenant SaaS products, high-throughput API integrations, legacy ERP modernization, and AI workflow automation built on modern, future-proof stacks.",
    banner_image: "/images/products/custom-solutions.jpg",
    cover_image: "/images/products/custom-solutions.jpg",
    gallery: [
      "/images/products/custom-solutions.jpg",
      "/images/products/school-erp.jpg",
      "/images/products/music-distribution.jpg",
    ],
    features: [
      { title: "Product Discovery & Architecture", description: "System blueprints, database modeling, API specs, and cost-optimized cloud infrastructure plans.", icon: "Compass" },
      { title: "Full-Stack Web & Mobile Builds", description: "SEO-optimized Next.js apps, high-concurrency Node/Python backends, and native-grade Flutter apps.", icon: "Layers" },
      { title: "AI & Workflow Automation", description: "Custom LLM copilots, RAG knowledge assistants, document OCR, and predictive analytics pipelines.", icon: "BrainCircuit" },
      { title: "Legacy System Modernization", description: "Zero-downtime migrations from monoliths or spreadsheets to modular cloud-native architectures.", icon: "RefreshCw" },
      { title: "Dedicated Security & QA", description: "Automated unit, integration, and load testing plus OWASP hardening before every release.", icon: "ShieldCheck" },
      { title: "Full IP Ownership & Support", description: "Clean documented repositories, full source ownership, DevOps handover, and optional SLA support.", icon: "Code2" },
    ],
    modules: [
      {
        name: "Discovery & Prototyping",
        description: "Validate user journeys and technical feasibility before writing production code.",
        highlights: ["Stakeholder Workshops", "Interactive Figma Prototypes", "Technical PRD & Estimation", "Security & Scale Blueprint"],
      },
      {
        name: "Agile Engineering Pod",
        description: "Cross-functional engineers, UI designers, and QA working in transparent 2-week sprints.",
        highlights: ["Weekly Live Staging Builds", "CI/CD Automated Pipelines", "Clean PR Code Reviews", "Dedicated Slack & Jira Channel"],
      },
      {
        name: "Launch, SRE & Evolution",
        description: "Smooth production cutover with real-time observability and ongoing feature iteration.",
        highlights: ["Zero-Downtime Deployment", "APM & Error Telemetry", "Performance Optimization", "Long-Term Roadmap Retainer"],
      },
    ],
    benefits: [
      "100% IP ownership with clean, maintainable, vendor-lock-in-free code.",
      "Accelerate time-to-market using our proven SaaS scaffolding accelerators.",
      "Direct communication with senior architects—zero junior handoffs.",
      "Flexible engagement models: Fixed Scope, Dedicated Pod, or Retainer.",
    ],
    industries: ["Startups & Venture SaaS", "Logistics & Supply Chain", "FinTech", "Healthcare", "Enterprise IT"],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS", "Kubernetes"],
    faqs: [
      {
        question: "Do we get full source code and intellectual property ownership?",
        answer: "Yes. Upon completion and milestone payment, 100% of the repository, cloud configs, Figma files, and IP belong to your organization.",
      },
      {
        question: "How do you estimate timeline and budget for custom software?",
        answer: "After a free 45-minute discovery call, we deliver a detailed architecture brief, phased milestone roadmap, and transparent pricing breakdown.",
      },
    ],
    live_demo_url: "https://nexacore.io/contact",
    pricing_label: "Fixed Scope or Dedicated Pod",
    version: "Tailored Build",
    is_featured: true,
    status: "published",
    sort_order: 6,
  },
];

export const SEED_SERVICES = [
  {
    title: "Custom Software Development",
    slug: "custom-software-development",
    short_description:
      "End-to-end engineering of resilient SaaS platforms, enterprise portals, and API ecosystems tailored to your exact operational workflows.",
    description:
      "We transform ambitious product visions into production-grade software engineered for scale, security, and long-term maintainability. From greenfield MVPs to complex multi-tenant enterprise platforms, our architects guide every layer—database modeling, cloud topology, API design, automated testing, and DevOps delivery.",
    icon: "Code2",
    features: [
      "Multi-tenant SaaS & enterprise portal engineering",
      "REST & GraphQL API architecture and third-party integrations",
      "Automated CI/CD pipelines & comprehensive test coverage",
      "AI copilots, workflow automation & data pipelines",
    ],
    deliverables: ["Architecture Blueprint", "Production Source Code", "API Documentation", "Cloud Deployment & Runbook"],
    image: "/images/products/custom-solutions.jpg",
    is_featured: true,
    sort_order: 1,
    status: "published",
  },
  {
    title: "Web Development",
    slug: "web-development",
    short_description:
      "Blazing-fast, SEO-engineered web applications and corporate platforms built with Next.js, React, TypeScript, and modern cloud infrastructure.",
    description:
      "Every millisecond and search impression counts. We craft server-rendered, Core Web Vitals-optimized web experiences featuring dynamic CMS control, advanced technical SEO, smooth Framer Motion interactions, and ironclad security—designed to convert visitors into qualified pipeline.",
    icon: "Globe",
    features: [
      "Next.js App Router, SSR & ISR optimization",
      "Dynamic SEO metadata, sitemaps & structured data",
      "Headless CMS & custom admin dashboard integration",
      "WCAG-accessible, responsive glassmorphic interfaces",
    ],
    deliverables: ["Responsive Web App", "Admin CMS Controls", "Technical SEO Audit", "Performance Scorecard"],
    image: "/images/products/crm-pro.jpg",
    is_featured: true,
    sort_order: 2,
    status: "published",
  },
  {
    title: "Mobile App Development",
    slug: "mobile-app-development",
    short_description:
      "Native-grade iOS and Android applications built with Flutter and React Native for seamless performance, offline sync, and delightful UX.",
    description:
      "Put your product directly in your customers' pockets with fluid 60fps mobile apps connected to your cloud backend in real time. We handle everything from gesture-driven prototyping and push notification engines to App Store and Play Store submission compliance.",
    icon: "Smartphone",
    features: [
      "Cross-platform Flutter & React Native delivery",
      "Offline-first architecture with smart cloud sync",
      "Biometric auth, push alerts & live GPS tracking",
      "Payment gateway & store compliance handling",
    ],
    deliverables: ["iOS & Android Binaries", "Unified API Layer", "Store Listing Assets", "Crash Telemetry Setup"],
    image: "/images/products/music-distribution.jpg",
    is_featured: true,
    sort_order: 3,
    status: "published",
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-design",
    short_description:
      "Premium SaaS interfaces, interactive prototypes, and scalable Figma design systems engineered to elevate brand trust and user retention.",
    description:
      "Great engineering deserves unforgettable presentation. Our product designers combine user research, information architecture, micro-interaction choreography, and modular token systems to deliver interfaces that look unmistakably modern and reduce user onboarding friction.",
    icon: "Palette",
    features: [
      "User research, journey mapping & wireframing",
      "High-craft Figma UI kits & design token systems",
      "Interactive clickable prototypes for stakeholder buy-in",
      "Developer handoff with motion & accessibility specs",
    ],
    deliverables: ["UX Research Flows", "Figma Design System", "Interactive Prototype", "Motion Specs"],
    image: "/images/products/hrms-suite.jpg",
    is_featured: true,
    sort_order: 4,
    status: "published",
  },
  {
    title: "ERP Development",
    slug: "erp-development",
    short_description:
      "Modular enterprise resource planning systems unifying finance, HR, inventory, operations, and executive analytics under one roof.",
    description:
      "Break down organizational silos with custom ERP systems built around how your teams actually work. Whether adapting our proven EduSphere, TalentPulse, or LedgerFlow cores or architecting a vertical ERP from scratch, we deliver real-time visibility, granular RBAC, and seamless data migration.",
    icon: "Database",
    features: [
      "Custom finance, HR, inventory & CRM modules",
      "Multi-branch / multi-entity role-based permissions",
      "Legacy spreadsheet & database migration pipelines",
      "Automated compliance, invoicing & audit logs",
    ],
    deliverables: ["Custom ERP Modules", "Data Migration Tools", "Role Permission Matrix", "Team Training Kit"],
    image: "/images/products/school-erp.jpg",
    is_featured: true,
    sort_order: 5,
    status: "published",
  },
  {
    title: "Digital Transformation",
    slug: "digital-transformation",
    short_description:
      "Modernize legacy platforms, automate repetitive operations, migrate to the cloud, and unlock data-driven decision making across your business.",
    description:
      "We partner with leadership teams to turn fragmented manual workflows into agile digital advantages. Our transformation roadmap combines cloud modernization, process automation, BI analytics dashboards, and change-management training to maximize measurable ROI.",
    icon: "Rocket",
    features: [
      "Legacy application re-architecture & cloud migration",
      "Robotic & API-driven workflow automation",
      "Executive BI dashboards & KPI instrumentation",
      "Security hardening, compliance & team enablement",
    ],
    deliverables: ["Transformation Roadmap", "Cloud Migration Plan", "KPI Dashboards", "Enablement Workshops"],
    image: "/images/products/billing-inventory.jpg",
    is_featured: true,
    sort_order: 6,
    status: "published",
  },
];

export const SEED_BLOGS = [
  {
    title: "Architecting Multi-Tenant SaaS & ERP Platforms with Next.js App Router",
    slug: "architecting-multi-tenant-saas-erp-nextjs",
    category_slug: "engineering-architecture",
    excerpt:
      "A practical blueprint for combining Server Components, clean data isolation, dynamic metadata, and edge-ready caching inside modern enterprise SaaS products.",
    content: `## Why Modern SaaS Teams Standardize on the App Router

Building an enterprise ERP or vertical SaaS platform requires balancing two seemingly opposite goals: **instant, SEO-indexable marketing pages** and **ultra-responsive, deeply interactive dashboards**.

Next.js App Router bridges that gap cleanly by letting Server Components fetch directly from your database without bloating the client JavaScript bundle, while isolating interactive charts, filters, and animations inside sleek Client Components.

### 1. Design Clean Tenant & Role Boundaries Early

Never bolt multi-tenancy or RBAC onto a codebase after launch. Establish clear service-layer guards so every API route and server action validates:
- Authenticated session integrity (HTTP-only signed cookies with timing-safe verification)
- Explicit role permissions (\`admin\`, \`editor\`, \`viewer\`)
- Input schemas validated at the boundary using Zod

### 2. Separate Presentation from Data Contracts

Keep UI components decoupled from raw database queries by creating a focused repository layer. That way, switching from SQLite or PostgreSQL to a dedicated microservice backend later requires zero churn inside your React tree.

### 3. Build SEO Directly Into the Data Layer

Enterprise buyers discover software through organic search. Rather than scattering hardcoded \`<title>\` strings across pages, store titles, descriptions, canonical URLs, Open Graph previews, and JSON-LD schema directly in your database—and expose a visual SEO editor inside your admin panel.

> The highest-leverage architectural decision in SaaS isn't picking the flashiest framework; it's designing clean, predictable contracts between your data, SEO metadata, and UI layers.

### Key Takeaways
- Prefer Server Components for indexable pages and data-heavy views.
- Enforce zero-trust validation on every mutation endpoint.
- Treat Core Web Vitals and structured data as first-class features.`,
    cover_image: "/images/products/custom-solutions.jpg",
    author_name: "Elena Rostova",
    author_role: "Chief Technology Officer",
    author_avatar: "",
    tags: ["Next.js", "SaaS", "Architecture", "ERP"],
    read_time: 6,
    status: "published",
    published_at: "2026-11-18T09:00:00Z",
  },
  {
    title: "Technical SEO Playbook for B2B Software & Product Companies in 2026",
    slug: "technical-seo-playbook-b2b-software-2026",
    category_slug: "seo-digital-growth",
    excerpt:
      "How dynamic metadata, SoftwareApplication schema, semantic heading hierarchies, and automated XML sitemaps turn product pages into high-intent organic pipelines.",
    content: `## Moving Beyond Generic Keyword Stuffing

Modern search engines and AI answer engines evaluate software websites on **clarity, structured meaning, speed, and topical authority**. A well-engineered product page for School ERP or HRMS software can consistently outrank bigger competitors when its technical SEO foundation is spotless.

### Dynamic Metadata From the Database

Every product, blog post, category, and landing page deserves unique, editable metadata:
- Concise Meta Titles (50–60 characters) containing your focus keyword naturally
- Action-oriented Meta Descriptions (140–160 characters) boosting click-through rate
- Explicit Canonical URLs preventing duplicate indexing across query parameters
- Rich Open Graph & Twitter Card images that convert social shares into demos

### Structured Data That Wins Rich Results

JSON-LD schema explicitly tells search engines what your page represents:
- **Organization** schema on global templates for brand entity authority
- **SoftwareApplication** schema on \`/products/[slug]\` highlighting category and features
- **FAQPage** schema unlocking expandable Q&A snippets directly in SERPs
- **BreadcrumbList** schema clarifying site hierarchy

### Core Web Vitals & Internal Linking

Pair server-side rendering with optimized image loading, clean H1 -> H2 -> H3 hierarchy, descriptive alt tags, and contextual internal links connecting blog insights back to relevant software products.

When your marketing and product teams can update all of this directly from an Admin SEO Center—with zero code deploys—organic growth becomes a repeatable system.`,
    cover_image: "/images/products/crm-pro.jpg",
    author_name: "Aarav Mehta",
    author_role: "Founder & CEO",
    author_avatar: "",
    tags: ["Technical SEO", "Schema Markup", "B2B Growth", "Next.js"],
    read_time: 5,
    status: "published",
    published_at: "2026-11-04T10:30:00Z",
  },
  {
    title: "How Modern School ERPs Cut Administrative Overhead by 78%",
    slug: "modern-school-erps-cut-administrative-overhead",
    category_slug: "saas-product-strategy",
    excerpt:
      "Inside the workflows that help schools automate admissions, biometric attendance, online fee collection, and parent communication across multiple campuses.",
    content: `## The Hidden Cost of Disconnected Spreadsheets

Academic leaders rarely lack dedication—they lack unified systems. When admissions live in one sheet, attendance in paper registers, and fee tracking in standalone accounting software, staff spend countless hours reconciling duplicates instead of mentoring students.

### Four High-ROI Automations Every School Should Enable

1. **Paperless Admissions Pipelines**: Capture web inquiries, schedule campus tours, verify documents, and convert admitted students straight into class rosters.
2. **Real-Time Fee Automation**: Automated installment invoices and WhatsApp payment reminders dramatically lower overdue balances while eliminating manual receipt books.
3. **Instant Attendance Alerts**: Syncing RFID/biometric gates with automated parent alerts builds trust and improves student safety immediately.
4. **Template-Driven Report Cards**: Generate board-compliant PDF transcripts with GPA analytics in minutes instead of weekends.

### Choosing a Scalable Platform

Prioritize cloud reliability, mobile-first parent portals, role-based access security, and responsive onboarding support—turning your campus technology into a genuine competitive differentiator for enrollment.`,
    cover_image: "/images/products/school-erp.jpg",
    author_name: "Priya Nair",
    author_role: "Head of Engineering Delivery",
    author_avatar: "",
    tags: ["School ERP", "EdTech", "Automation", "Digital Campus"],
    read_time: 4,
    status: "published",
    published_at: "2026-10-21T08:00:00Z",
  },
  {
    title: "Designing Royalty Engines & DDEX Pipelines for Independent Music Labels",
    slug: "designing-royalty-engines-ddex-music-labels",
    category_slug: "engineering-architecture",
    excerpt:
      "An inside look at metadata quality control, automated ISRC assignment, DSP delivery, and multi-party split accounting inside white-label music distribution platforms.",
    content: `## Why Music Distribution Is Fundamentally a Data Precision Problem

Delivering audio files to 150+ DSPs is only the first mile. What truly separates an institutional-grade distribution platform is **metadata accuracy** and **transparent royalty accounting**.

### Automating Quality Control Before Delivery

Rejected releases delay marketing campaigns and frustrate artists. Smart ingestion engines validate audio sample rates, artwork resolution, explicit flags, contributor credits, and territory rights automatically before assembling DDEX packages.

### Building Trust With Transparent Splits

Artists and producers expect real-time visibility into earnings. A resilient royalty ledger parses diverse DSR statement formats, applies track-level percentage splits, accounts for recoupable advances, and maintains an immutable audit log for every payout batch.`,
    cover_image: "/images/products/music-distribution.jpg",
    author_name: "Daniel Kim",
    author_role: "VP of Product & UX Design",
    author_avatar: "",
    tags: ["Music Tech", "DDEX", "Royalties", "FinTech"],
    read_time: 5,
    status: "published",
    published_at: "2026-10-08T11:15:00Z",
  },
  {
    title: "Motion Design That Feels Enterprise-Grade — Not Distracting",
    slug: "motion-design-enterprise-saas-ux",
    category_slug: "saas-product-strategy",
    excerpt:
      "Practical rules for using Framer Motion, scroll choreography, subtle glassmorphism, and prefers-reduced-motion accessibility in high-trust B2B software.",
    content: `## Motion With Purpose Builds Perceived Reliability

Subtle, physically grounded motion helps users understand spatial relationships, confirms state changes, and elevates perceived engineering quality. Excessive bouncing or sluggish parallax achieves the exact opposite.

### Our Five Motion Principles at NexaCore

- **Fast & Decisive Easing**: Keep UI reveals crisp (0.35–0.6s) with smooth deceleration curves.
- **Viewport-Safe Staggering**: Animate grid cards sequentially once on scroll—never re-hiding content users already read.
- **Respect Accessibility**: Wrap your entire app in \`<MotionConfig reducedMotion="user">\` so motion-sensitive users experience calm, instant transitions.
- **GPU-Friendly Transforms**: Stick to \`transform\` and \`opacity\` to maintain rock-solid 60fps across laptops and mobile devices.
- **Interactive Feedback**: Subtle hover lifts, magnetic borders, and tactile button presses guide attention effortlessly toward conversion actions.`,
    cover_image: "/images/products/hrms-suite.jpg",
    author_name: "Daniel Kim",
    author_role: "VP of Product & UX Design",
    author_avatar: "",
    tags: ["UI/UX", "Framer Motion", "Design Systems", "Accessibility"],
    read_time: 4,
    status: "published",
    published_at: "2026-09-25T14:00:00Z",
  },
  {
    title: "Zero-Downtime Inventory & Billing Modernization for Multi-Store Retail",
    slug: "zero-downtime-inventory-billing-modernization",
    category_slug: "seo-digital-growth",
    excerpt:
      "How wholesalers and retail chains transition from desktop accounting silos to real-time cloud POS, barcode workflows, and live margin intelligence.",
    content: `## Real-Time Margin Clarity Beats End-of-Month Surprises

Most retail and wholesale businesses discover stock leakage or unprofitable SKUs weeks too late. Migrating to a cloud-native billing and inventory platform unlocks live visibility across every checkout counter and warehouse rack.

### Three Phases to a Smooth Cutover

1. **Clean Master SKU Data**: Standardize barcodes, tax codes (HSN/VAT), supplier mappings, and reorder thresholds before import.
2. **Parallel Billing Validation**: Run cloud POS side-by-side for 48 hours to validate thermal printing, tax calculations, and payment reconciliation.
3. **Executive Margin Dashboards**: Automate low-stock purchase alerts and daily cashflow summaries delivered directly to leadership.`,
    cover_image: "/images/products/billing-inventory.jpg",
    author_name: "Priya Nair",
    author_role: "Head of Engineering Delivery",
    author_avatar: "",
    tags: ["Inventory", "Billing", "Retail Tech", "Cloud ERP"],
    read_time: 4,
    status: "published",
    published_at: "2026-09-10T09:30:00Z",
  },
];

export const SEED_TESTIMONIALS = [
  {
    name: "Vikram Deshmukh",
    role: "Managing Trustee",
    company: "Horizon International Schools",
    quote:
      "EduSphere ERP replaced four disconnected tools across our six campuses. Fee collection timeliness jumped 42% in the first term, and parents rave about the real-time mobile app.",
    rating: 5,
    avatar: "",
    product_name: "EduSphere ERP",
    is_featured: true,
    sort_order: 1,
    status: "published",
  },
  {
    name: "Sophia Alverez",
    role: "VP of People Operations",
    company: "Crestline Global Logistics",
    quote:
      "Running payroll for 650+ employees used to consume three full days every month. With TalentPulse HRMS, it takes twenty minutes—with zero errors and spotless audit trails.",
    rating: 5,
    avatar: "",
    product_name: "TalentPulse HRMS",
    is_featured: true,
    sort_order: 2,
    status: "published",
  },
  {
    name: "Marcus Sterling",
    role: "Founder & Label Director",
    company: "PulseWave Records UK",
    quote:
      "SoundBridge gave us our own white-label distribution empire. Automated metadata QC and transparent royalty splits immediately elevated our roster retention and partner trust.",
    rating: 5,
    avatar: "",
    product_name: "SoundBridge Distribution",
    is_featured: true,
    sort_order: 3,
    status: "published",
  },
  {
    name: "Ananya Kapoor",
    role: "Chief Revenue Officer",
    company: "ScaleMetric B2B",
    quote:
      "PipelineIQ is the first CRM our sales reps actually love updating. Visual Kanban stages and instant WhatsApp lead capture boosted our demo booking rate by 36%.",
    rating: 5,
    avatar: "",
    product_name: "PipelineIQ CRM",
    is_featured: true,
    sort_order: 4,
    status: "published",
  },
  {
    name: "David Okafor",
    role: "Operations Director",
    company: "MetroMart Retail Group",
    quote:
      "LedgerFlow synchronized twelve store counters and three central warehouses in under two weeks. We eliminated dead stock and cut tax preparation time by 80%.",
    rating: 5,
    avatar: "",
    product_name: "LedgerFlow Billing & Inventory",
    is_featured: true,
    sort_order: 5,
    status: "published",
  },
  {
    name: "Claire Beaumont",
    role: "Head of Digital Product",
    company: "Novara Health Systems",
    quote:
      "NexaCore's custom engineering pod felt like an extension of our leadership team. Their architecture discipline, UI polish, and delivery speed are genuinely world-class.",
    rating: 5,
    avatar: "",
    product_name: "NexaForge Custom Suite",
    is_featured: true,
    sort_order: 6,
    status: "published",
  },
];

export const SEED_FAQS = [
  {
    question: "Can we request a live personalized demo before purchasing?",
    answer:
      "Yes! Every product page includes a Request Demo form. Our solutions architect will walk your team through live workflows tailored to your industry within 24 hours.",
    category: "General",
    sort_order: 1,
    status: "published",
  },
  {
    question: "Are your software products customizable for our exact workflows?",
    answer:
      "Absolutely. All NexaCore platforms feature modular architectures, custom roles, configurable fields, and optional white-label branding—plus our engineering team builds bespoke extensions whenever needed.",
    category: "Products",
    sort_order: 2,
    status: "published",
  },
  {
    question: "How is SEO managed across products, blogs, and landing pages?",
    answer:
      "Every page, product, blog post, and category has independent dynamic SEO controls in the Admin Panel—including meta titles, descriptions, canonical URLs, Open Graph tags, robots directives, focus keywords, and custom JSON-LD schema markup.",
    category: "SEO & CMS",
    sort_order: 3,
    status: "published",
  },
  {
    question: "What security measures protect our enterprise data?",
    answer:
      "We enforce HTTPS/TLS encryption in transit, hashed passwords using scrypt with unique salts, HTTP-only signed session cookies, role-based access control, Zod input validation, and spam protection across all forms.",
    category: "Security",
    sort_order: 4,
    status: "published",
  },
  {
    question: "Do you provide data migration, onboarding, and post-launch support?",
    answer:
      "Yes. Every enterprise deployment includes structured CSV/API migration, staff training sessions, comprehensive documentation, and dedicated ongoing SLA support.",
    category: "Support",
    sort_order: 5,
    status: "published",
  },
];

export const SEED_ENQUIRIES = [
  {
    type: "demo",
    name: "Rohan Sharma",
    email: "rohan@oakridgeacademy.edu",
    phone: "+91 98201 44520",
    company: "Oakridge International Academy",
    product_slug: "edusphere-erp",
    product_name: "EduSphere ERP",
    subject: "Multi-campus School ERP demo request",
    message: "We run 3 K-12 campuses with ~2,800 students and want to automate admissions, online fee collection, and bus GPS tracking before next term.",
    source_page: "/products/edusphere-erp",
    status: "new",
    notes: "High priority multi-campus prospect.",
  },
  {
    type: "product",
    name: "Liam Chen",
    email: "liam@velvetbeats.co",
    phone: "+44 7700 900312",
    company: "VelvetBeats Distribution",
    product_slug: "soundbridge-music-distribution",
    product_name: "SoundBridge Distribution",
    subject: "White-label music distribution platform licensing",
    message: "Looking to migrate 14,000 tracks onto our own branded distribution portal with automated split royalty accounting.",
    source_page: "/products/soundbridge-music-distribution",
    status: "contacted",
    notes: "Discovery call scheduled for Thursday.",
  },
  {
    type: "contact",
    name: "Hannah Brooks",
    email: "h.brooks@vertexlogistics.com",
    phone: "+1 (312) 555-0194",
    company: "Vertex Logistics Inc.",
    product_slug: null,
    product_name: "",
    subject: "Custom fleet management portal development",
    message: "We need a custom Next.js + mobile platform to unify dispatch scheduling, automated invoicing, and client shipment tracking.",
    source_page: "/contact",
    status: "qualified",
    notes: "Architecture proposal sent.",
  },
  {
    type: "demo",
    name: "Neha Kulkarni",
    email: "neha@cloudgrid.in",
    phone: "+91 99100 77812",
    company: "CloudGrid Systems",
    product_slug: "talentpulse-hrms",
    product_name: "TalentPulse HRMS",
    subject: "HRMS & Payroll demo for 220 staff",
    message: "Interested in biometric sync, leave automation, and quarterly OKR dashboards.",
    source_page: "/products/talentpulse-hrms",
    status: "new",
    notes: "",
  },
];

export const SEED_PAGE_SEO = [
  {
    entity_type: "page",
    entity_key: "home",
    meta_title: "NexaCore | Transforming Ideas Into Powerful Digital Solutions",
    meta_description:
      "NexaCore builds enterprise SaaS products, School ERP, HRMS, Music Distribution, CRM, Billing & Inventory software, and custom digital solutions worldwide.",
    meta_keywords:
      "software solutions company, school ERP software, HRMS software, music distribution platform, CRM software, billing inventory software, custom software development",
    canonical_url: "/",
    og_title: "NexaCore — Enterprise Software & SaaS Product Engineering",
    og_description:
      "Explore scalable cloud software products and bespoke engineering services built to accelerate enterprise growth.",
    og_image: "/images/products/custom-solutions.jpg",
    twitter_card: "summary_large_image",
    robots_index: true,
    robots_follow: true,
    focus_keyword: "software solutions",
    schema_markup: "",
  },
  {
    entity_type: "page",
    entity_key: "products",
    meta_title: "Enterprise Software Products | ERP, HRMS, CRM & SaaS — NexaCore",
    meta_description:
      "Browse NexaCore's flagship software catalog: EduSphere School ERP, TalentPulse HRMS, SoundBridge Music Distribution, PipelineIQ CRM, LedgerFlow Billing, and custom suites.",
    meta_keywords:
      "enterprise software products, SaaS catalog, School ERP, HRMS, Music Distribution, CRM, Inventory Billing",
    canonical_url: "/products",
    og_title: "NexaCore Software Products Catalog",
    og_description:
      "Cloud-native software solutions ready to deploy, customize, and scale across industries.",
    og_image: "/images/products/school-erp.jpg",
    twitter_card: "summary_large_image",
    robots_index: true,
    robots_follow: true,
    focus_keyword: "enterprise software products",
    schema_markup: "",
  },
  {
    entity_type: "page",
    entity_key: "services",
    meta_title: "Software Development Services | Web, Mobile, ERP & UI/UX — NexaCore",
    meta_description:
      "Full-cycle custom software development, Next.js web apps, Flutter mobile apps, UI/UX design systems, ERP development, and digital transformation consulting.",
    meta_keywords:
      "custom software development, web development company, mobile app development, UI UX design, ERP development, digital transformation",
    canonical_url: "/services",
    og_title: "Software Engineering & Digital Transformation Services | NexaCore",
    og_description:
      "From concept and UI/UX systems to scalable cloud launch—senior engineering pods ready for your roadmap.",
    og_image: "/images/products/custom-solutions.jpg",
    twitter_card: "summary_large_image",
    robots_index: true,
    robots_follow: true,
    focus_keyword: "custom software development",
    schema_markup: "",
  },
  {
    entity_type: "page",
    entity_key: "about",
    meta_title: "About NexaCore | Enterprise Software Engineering & Leadership",
    meta_description:
      "Learn about NexaCore's mission, vision, journey since 2018, and senior engineering leadership powering 240+ enterprise deployments across 18+ countries.",
    meta_keywords: "about NexaCore, software engineering company, IT leadership team, SaaS company story",
    canonical_url: "/about",
    og_title: "About NexaCore Technologies",
    og_description:
      "Engineering software that powers modern enterprises with security, craft, and measurable ROI.",
    og_image: "/images/products/custom-solutions.jpg",
    twitter_card: "summary_large_image",
    robots_index: true,
    robots_follow: true,
    focus_keyword: "NexaCore",
    schema_markup: "",
  },
  {
    entity_type: "page",
    entity_key: "blog",
    meta_title: "Insights & Engineering Blog | SaaS, SEO & ERP Guides — NexaCore",
    meta_description:
      "Read deep dives on Next.js architecture, technical SEO playbooks, School ERP automation, music distribution royalty engines, and modern SaaS UX.",
    meta_keywords: "software engineering blog, Next.js architecture, technical SEO, ERP automation, SaaS insights",
    canonical_url: "/blog",
    og_title: "NexaCore Insights & Engineering Blog",
    og_description:
      "Actionable playbooks on cloud software engineering, technical SEO, and enterprise product growth.",
    og_image: "/images/products/crm-pro.jpg",
    twitter_card: "summary_large_image",
    robots_index: true,
    robots_follow: true,
    focus_keyword: "software engineering blog",
    schema_markup: "",
  },
  {
    entity_type: "page",
    entity_key: "contact",
    meta_title: "Contact NexaCore | Request a Free Consultation or Live Demo",
    meta_description:
      "Get in touch with NexaCore for software demos, custom development quotes, enterprise licensing, or technical consulting. Fast response via email, phone, or WhatsApp.",
    meta_keywords: "contact NexaCore, request software demo, free consultation, enterprise software quote",
    canonical_url: "/contact",
    og_title: "Talk to Our Software Architects | NexaCore",
    og_description:
      "Schedule a free consultation or live product demo with our senior engineering team.",
    og_image: "/images/products/custom-solutions.jpg",
    twitter_card: "summary_large_image",
    robots_index: true,
    robots_follow: true,
    focus_keyword: "free consultation",
    schema_markup: "",
  },
] as const;
