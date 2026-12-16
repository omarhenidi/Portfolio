import type { IconName } from "@/components/ui/Icon";
import type { WorkFilter } from "@/lib/constants";

export type Project = {
  slug: string;
  title: string;
  category: string;
  filters: Exclude<WorkFilter, "All Projects">[];
  description: string;
  shortDescription: string;
  tags: string[];
  image: string;
  imageBackground?: string;
  role?: string;
  timeline?: string;
  status?: string;
  sites?: { label: string; url: string }[];
  privateSites?: { label: string }[];
  dashboardFeatures?: string[];
  overview?: string[];
  architecture?: { icon: IconName; title: string; description: string }[];
  results?: { value: string; label: string }[];
  stack?: string[];
};

/** Soft light plate used for most brand cards */
const DEFAULT_IMAGE_BACKGROUND = "#f7f8fa";

export function getProjectImageBackground(project: Project): string {
  return project.imageBackground ?? DEFAULT_IMAGE_BACKGROUND;
}

/**
 * Work order:
 * 1) Inovara, Oraixen, Inovara Vending, ShopiSonic, Gefires, MAAT
 * 2) Remaining Oraixen deliveries and earlier platforms
 */
export const projects: Project[] = [
  // ── Companies ──────────────────────────────────────────────
  {
    slug: "inovara",
    title: "Inovara",
    category: "Company / Brand Portfolio",
    filters: ["E-commerce", "Industrial"],
    description:
      "Parent company that builds, operates, and scales independent brands across e-commerce, SaaS, retail, vending, and industrial safety.",
    shortDescription:
      "Multi-sector brand portfolio company building and operating independent businesses.",
    tags: ["Ventures", "Brand Portfolio", "Next.js"],
    image: "/images/projects/inovara.webp",
    imageBackground: "#f7f8fa",
    role: "CEO & Founder",
    timeline: "Present",
    status: "Live",
    sites: [{ label: "Company Site", url: "https://inovara.net/" }],
    overview: [
      "Inovara builds, operates, and develops independent brands across e-commerce, SaaS, retail, vending, and industrial safety — structured as a focused portfolio for long-term growth.",
      "As CEO & Founder, Omar sets company direction, portfolio strategy, and how each brand is built, operated, and scaled under the Inovara umbrella.",
    ],
    architecture: [
      {
        icon: "hub",
        title: "Brand Portfolio",
        description:
          "Independent brands with their own markets and identities, operated under one corporate structure.",
      },
      {
        icon: "memory",
        title: "Company Platform",
        description:
          "Public company presence, brand pages, and partnership network supporting multi-sector growth.",
      },
    ],
    results: [
      { value: "3+", label: "Active Brands" },
      { value: "5", label: "Sectors" },
      { value: "Live", label: "Company" },
    ],
    stack: ["Next.js", "TypeScript", "Brand Strategy", "Operations"],
  },
  {
    slug: "oraixen",
    title: "Oraixen",
    category: "Company / Technology",
    filters: ["SaaS"],
    description:
      "Technology company delivering web, mobile, and AI platforms for businesses building and scaling digital products.",
    shortDescription:
      "Web, mobile, and AI product engineering company for modern digital platforms.",
    tags: ["Web", "Mobile", "AI"],
    image: "/images/projects/oraixen.webp",
    imageBackground: "#000000",
    role: "Co-Founder",
    timeline: "Present",
    status: "Live",
    sites: [{ label: "Company Site", url: "https://oraixen.com/" }],
    overview: [
      "Oraixen is a technology company focused on web, mobile, and AI development — helping organizations ship reliable digital products with clear engineering direction.",
      "As Co-Founder, Omar helps lead product engineering, architecture decisions, and delivery across client and venture platforms.",
    ],
    architecture: [
      {
        icon: "hub",
        title: "Product Delivery",
        description:
          "End-to-end software delivery spanning product definition, engineering, and launch.",
      },
      {
        icon: "memory",
        title: "Platform Engineering",
        description:
          "Modern stacks for web applications, mobile experiences, and AI-assisted product workflows.",
      },
    ],
    results: [
      { value: "Web", label: "Platforms" },
      { value: "Mobile", label: "Applications" },
      { value: "AI", label: "Capabilities" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Laravel", "MySQL"],
  },

  // ── Inovara brands ─────────────────────────────────────────
  {
    slug: "inovara-vending",
    title: "Inovara Vending",
    category: "Brand / Vending & Retail",
    filters: ["E-commerce", "Industrial"],
    description:
      "Vending and retail brand offering smart machines, installation, maintenance, and commercial retail operations.",
    shortDescription:
      "Smart vending machines and retail operations under the Inovara portfolio.",
    tags: ["Retail", "Operations", "Next.js"],
    image: "/images/projects/inovara-vending.webp",
    imageBackground: "#ffffff",
    role: "CEO & Founder",
    timeline: "Present",
    status: "Live",
    sites: [
      { label: "Website", url: "https://vending.inovara.net/" },
      { label: "Brand Page", url: "https://inovara.net/brands/inovara-vending" },
    ],
    overview: [
      "Inovara Vending is a brand of Inovara providing vending machines, retail solutions, products, and related services for businesses and consumers.",
      "The platform covers machine catalogue, commercial quoting, and operations across juice, coffee, pizza, fries, protein drinks, and more — with cashless payments and remote monitoring.",
    ],
    architecture: [
      {
        icon: "hub",
        title: "Commercial Catalogue",
        description:
          "Product catalogue and quote flow for commercial vending machines and retail packages.",
      },
      {
        icon: "memory",
        title: "Retail Operations",
        description:
          "Deployment, monitoring, and service model supporting continuous retail operations.",
      },
    ],
    results: [
      { value: "Live", label: "Catalogue" },
      { value: "24/7", label: "Retail Ops" },
      { value: "EG", label: "Market" },
    ],
    stack: ["Next.js", "TypeScript", "Retail Ops", "Remote Monitoring"],
  },
  {
    slug: "shopisonic",
    title: "ShopiSonic",
    category: "Brand / E-commerce",
    filters: ["E-commerce"],
    description:
      "E-commerce marketplace with product catalogue, checkout, and administrative commerce tools.",
    shortDescription:
      "Marketplace platform for catalogue, checkout, and commerce operations.",
    tags: ["React", "Laravel", "MySQL"],
    image: "/images/projects/shopisonic.webp",
    imageBackground: "#ffffff",
    role: "CEO & Founder",
    timeline: "Present",
    status: "Live",
    sites: [{ label: "Website", url: "https://shopisonic.com/" }],
    overview: [
      "ShopiSonic is an e-commerce marketplace brand under Inovara — covering catalogue browsing, checkout, and administrative commerce tools.",
      "As CEO & Founder of Inovara, Omar leads product direction and how ShopiSonic fits the broader brand portfolio.",
    ],
    stack: ["React", "Laravel", "MySQL", "REST APIs"],
  },
  {
    slug: "gefires",
    title: "Gefires",
    category: "Brand / Industrial Safety",
    filters: ["Industrial"],
    description:
      "Industrial fire-safety brand and digital presence for professional protection systems and facility safety.",
    shortDescription:
      "Industrial fire-safety brand with a professional product and services presence.",
    tags: ["React", "Laravel", "MySQL"],
    image: "/images/projects/gefires.webp",
    imageBackground: "#000000",
    role: "CEO & Founder",
    timeline: "Present",
    status: "Live",
    sites: [{ label: "Website", url: "https://gefires.com/" }],
    overview: [
      "Gefires is an industrial fire-safety brand under Inovara — covering professional protection systems and facility safety.",
      "As CEO & Founder of Inovara, Omar leads brand direction and how Gefires fits the broader portfolio.",
    ],
    stack: ["React", "Laravel", "MySQL"],
  },
  {
    slug: "maat",
    title: "MAAT Group",
    category: "SaaS / Logistics",
    filters: ["SaaS"],
    description:
      "Import platform for sourcing, quality control, and logistics — with a public site and a full operations dashboard.",
    shortDescription:
      "Import-from-China platform with consumer site and 13-module operations dashboard.",
    tags: ["Next.js", "Laravel", "MySQL"],
    image: "/images/projects/maat.webp",
    imageBackground: "#192636",
    timeline: "Feb 2025 – Aug 2026",
    status: "Live",
    sites: [{ label: "Website", url: "https://maat.vip/" }],
    privateSites: [{ label: "Admin Dashboard" }],
    dashboardFeatures: [
      "Dashboard",
      "Products",
      "Quotations",
      "Orders",
      "Transfers",
      "Clients",
      "Suppliers",
      "Admins",
      "CRM",
      "Tasks",
      "Inquiries",
      "Blogs",
      "Appointments",
      "Calendar",
      "Team Coordination",
    ],
    overview: [
      "MAAT Group helps businesses import from China — two live platforms serving 1,000+ clients worldwide across sourcing, quality control, logistics, cost estimation, and client onboarding.",
      "Delivered through Oraixen. The admin dashboard spans 13 operational modules — products, quotations, orders, transfers, clients, suppliers, CRM, tasks, inquiries, appointments, and team coordination — with a focus on stability, security, and scalable growth.",
    ],
    architecture: [
      {
        icon: "hub",
        title: "Consumer Platform",
        description:
          "Public site for import services, cost estimates, supplier discovery, and client onboarding.",
      },
      {
        icon: "memory",
        title: "Operations Dashboard",
        description:
          "Modular operations hub covering sourcing, sales, logistics, CRM, and internal coordination.",
      },
    ],
    results: [
      { value: "1k+", label: "Clients" },
      { value: "13", label: "Modules" },
      { value: "2", label: "Platforms" },
    ],
    stack: ["Next.js", "Laravel", "MySQL", "TypeScript", "Tailwind CSS", "REST APIs"],
  },

  // ── Oraixen deliveries ─────────────────────────────────────
  {
    slug: "ghiras-al-usrah",
    title: "Ghiras Al Usrah",
    category: "Healthcare / Telehealth",
    filters: ["Healthcare", "SaaS"],
    description:
      "Counseling and telehealth platform for booking, consultant schedules, payments, and hybrid consultations in Saudi Arabia.",
    shortDescription:
      "Digital counseling platform with booking, payments, and hybrid consultations.",
    tags: ["Laravel", "Flutter", "Next.js"],
    image: "/images/projects/ghiras-al-usrah.webp",
    imageBackground: "#ffffff",
    status: "Live",
    sites: [
      { label: "Website", url: "https://ghirasalusrah.com/" },
      { label: "Case Study", url: "https://oraixen.com/en/projects/ghiras-al-usrah" },
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.oraixen.ghirasalusrah",
      },
    ],
    overview: [
      "Ghiras Al Usrah is a family and psychological counseling platform in Saudi Arabia — replacing paper and Excel workflows with digital booking, consultant scheduling, payments, reminders, and hybrid in-person and video consultations.",
      "Delivered through Oraixen across web and Android with Laravel, Flutter, and Next.js.",
    ],
    stack: ["Laravel", "Flutter", "Next.js"],
  },
  {
    slug: "naseh",
    title: "Naseh",
    category: "Loyalty / Fintech",
    filters: ["SaaS", "Fintech"],
    description:
      "Egyptian loyalty and savings app with QR discounts, points, membership tiers, and family sharing across partner merchants.",
    shortDescription:
      "Loyalty and rewards app for discounts, points, and partner merchants in Egypt.",
    tags: ["Flutter", "Next.js", "Node.js"],
    image: "/images/projects/naseh.webp",
    imageBackground: "#f7f8fa",
    status: "Live",
    sites: [
      { label: "Website", url: "https://naseh.app" },
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/naseh-%D9%86%D8%A7%D8%B5%D8%AD/id6836800224",
      },
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.oraixen.naseh",
      },
    ],
    overview: [
      "Naseh is a loyalty and rewards platform in Egypt — members activate a card, show a QR at checkout for instant discounts, and earn redeemable points across restaurants, pharmacies, clinics, and more.",
      "Delivered through Oraixen across web, iOS, and Android — membership tiers, family point sharing, merchant discovery, and appointment booking.",
    ],
    stack: ["Flutter", "Next.js", "Node.js"],
  },
  {
    slug: "duvdu",
    title: "Duvdu",
    category: "Marketplace / Creative Services",
    filters: ["SaaS", "E-commerce"],
    description:
      "Freelance and creative services marketplace with booking, milestones, asset delivery, and escrow-backed payments in Egypt.",
    shortDescription:
      "Creative services marketplace with booking, milestones, and escrow payments.",
    tags: ["Flutter", "Next.js", "Node.js"],
    image: "/images/projects/duvdu.webp",
    imageBackground: "#0a0a0c",
    status: "Live",
    sites: [
      { label: "Website", url: "https://duvdu.com" },
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.duvdu.duvdu_app",
      },
      { label: "App Store", url: "https://apps.apple.com/eg/app/duvdu/id6743176883" },
      { label: "Case Study", url: "https://oraixen.com/en/projects/du-v-du" },
    ],
    overview: [
      "Duvdu is a media production and freelance marketplace connecting clients with creative service providers through booking, project milestones, asset delivery, and escrow-backed payments.",
      "Delivered through Oraixen across web, iOS, and Android.",
    ],
    stack: ["Flutter", "Next.js", "Node.js", "AWS"],
  },
  {
    slug: "lookfindr",
    title: "Lookfindr",
    category: "SaaS / Salon CRM",
    filters: ["SaaS"],
    description:
      "Salon and spa management platform with CRM, online booking, staff tools, payments, and admin operations.",
    shortDescription:
      "Full-stack salon and spa platform with booking, CRM, and e-commerce.",
    tags: ["Next.js", "Laravel", "MySQL"],
    image: "/images/projects/lookfindr.webp",
    imageBackground: "#ffffff",
    timeline: "Sep 2023 – Nov 2025",
    status: "Live",
    sites: [
      { label: "Website", url: "https://lookfindr.com/" },
      { label: "CRM App", url: "https://app.lookfindr.com/" },
    ],
    overview: [
      "Lookfindr is a salon and spa management platform built with Laravel APIs and Next.js applications for consumers and salon teams — covering bookings, staff, services, payments, and e-commerce.",
      "Delivered through Oraixen across both live apps — connecting CRM operations, finance, inventory, analytics, and customer engagement into one coherent product.",
    ],
    architecture: [
      {
        icon: "hub",
        title: "Consumer & Salon Apps",
        description:
          "Booking, services, staff, and payment experiences powered by Laravel APIs and Next.js.",
      },
      {
        icon: "memory",
        title: "CRM & Admin",
        description:
          "Operations, finance, inventory, analytics, and customer tools in a unified dashboard.",
      },
    ],
    results: [
      { value: "2", label: "Live Apps" },
      { value: "5+", label: "CRM Modules" },
      { value: "Live", label: "Booking" },
    ],
    stack: ["Next.js", "Laravel", "MySQL", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "the-box-escape-room",
    title: "The Box Escape Room",
    category: "Entertainment / Leisure",
    filters: ["Entertainment", "SaaS"],
    description:
      "Web presence and digital experience for an immersive escape-room venue in the United States.",
    shortDescription:
      "Escape-room brand web experience for bookings and venue discovery in the US.",
    tags: ["Next.js", "Web"],
    image: "/images/projects/the-box-escape-room.webp",
    imageBackground: "#000000",
    status: "Live",
    sites: [{ label: "Website", url: "https://theboxescaperoom.com/" }],
    overview: [
      "The Box Escape Room is an entertainment and leisure venue in the United States focused on immersive, story-driven escape experiences.",
      "Delivered through Oraixen as a web product supporting brand presence, room discovery, and the guest booking journey.",
    ],
    stack: ["Next.js", "Web"],
  },
  {
    slug: "shuaa-alamal",
    title: "Shuaa Al-Amal",
    category: "Healthcare / Community",
    filters: ["Healthcare"],
    description:
      "Healthcare and community portal in Saudi Arabia helping people access aid, medical information, and support services.",
    shortDescription:
      "Healthcare community portal for aid access and medical resources in Saudi Arabia.",
    tags: ["Next.js", "Laravel", "MySQL"],
    image: "/images/projects/shuaa-alamal.webp",
    imageBackground: "#ffffff",
    status: "Live",
    sites: [{ label: "Website", url: "https://www.shuaa-alamal.com/" }],
    overview: [
      "Shuaa Al-Amal is a healthcare and community platform in Saudi Arabia focused on helping people discover aid pathways and medical resources.",
      "Delivered through Oraixen as a web product with clear information architecture so visitors can reach services and support quickly.",
    ],
    stack: ["Next.js", "Laravel", "MySQL"],
  },
  {
    slug: "chiaka",
    title: "Chiaka",
    category: "Fashion / E-commerce",
    filters: ["E-commerce"],
    description:
      "Made-to-measure fashion platform with tailored ordering and a streamlined checkout experience.",
    shortDescription:
      "Online tailoring platform for made-to-measure fashion orders.",
    tags: ["React", "Laravel", "MySQL"],
    image: "/images/projects/chiaka.webp",
    imageBackground: "#333333",
    status: "Live",
    overview: [
      "Chiaka is an online fashion platform focused on made-to-measure ordering — translating custom garment requirements into a clear digital purchase flow.",
      "Delivered through Oraixen — product presentation, order capture, and checkout so customers can complete tailored purchases without friction.",
    ],
    stack: ["React", "Laravel", "MySQL", "REST APIs"],
  },
  {
    slug: "ibdl",
    title: "IBDL",
    category: "EdTech / Certification",
    filters: ["EdTech"],
    description:
      "Certification and learning portal for the International Business Driving License program.",
    shortDescription:
      "Certification and learning management portal for IBDL programs.",
    tags: ["Next.js", "Laravel", "MySQL"],
    image: "/images/projects/ibdl.webp",
    imageBackground: "#ffffff",
    status: "Live",
    sites: [{ label: "Website", url: "https://ibdl.net/" }],
    overview: [
      "IBDL is a certification and learning portal supporting International Business Driving License programs and related educational workflows.",
      "Delivered through Oraixen — learning content, certification journeys, and web delivery in a production-ready education experience.",
    ],
    stack: ["Next.js", "Laravel", "MySQL", "REST APIs"],
  },
  {
    slug: "order",
    title: "Order",
    category: "E-commerce / Retail",
    filters: ["E-commerce"],
    description:
      "E-commerce platform with catalogue, cart, checkout, and order management workflows.",
    shortDescription:
      "Commerce platform covering catalogue, cart, checkout, and orders.",
    tags: ["React", "Laravel", "MySQL"],
    image: "/images/projects/order.webp",
    imageBackground: "#000000",
    timeline: "Oct 2022 – Feb 2023",
    status: "Live",
    sites: [{ label: "Website", url: "https://www.orderfs.com/" }],
    overview: [
      "Order is an e-commerce platform built around core commerce journeys — catalogue browsing, cart, checkout, and order management.",
      "Delivered through Oraixen with a focus on reliable storefront flows and maintainable full-stack delivery.",
    ],
    stack: ["React", "Laravel", "MySQL", "REST APIs"],
  },
  {
    slug: "tamweel-misr",
    title: "Tamweel Misr",
    category: "Fintech / Mortgage",
    filters: ["Fintech"],
    description:
      "Digital mortgage experience for residential and commercial property financing products.",
    shortDescription:
      "Digital mortgage platform for residential and commercial financing.",
    tags: ["React", "Laravel", "MySQL"],
    image: "/images/projects/tamweel-misr.webp",
    imageBackground: "#000000",
    timeline: "Jul 2022 – Sep 2022",
    status: "Live",
    sites: [{ label: "Website", url: "https://easwaaqmisr.com/products/" }],
    overview: [
      "Tamweel Misr presents digital mortgage and financing products for residential and commercial property needs.",
      "Delivered through Oraixen — clear product presentation and full-stack delivery within a regulated financial services context.",
    ],
    stack: ["React", "Laravel", "MySQL"],
  },
];

export function projectMatchesFilter(project: Project, filter: WorkFilter): boolean {
  if (filter === "All Projects") return true;
  return project.filters.includes(filter);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

const FEATURED_SLUGS = [
  "inovara",
  "oraixen",
  "inovara-vending",
  "shopisonic",
] as const;

export const featuredProjects = FEATURED_SLUGS.map(
  (slug) => projects.find((p) => p.slug === slug)!
).filter(Boolean);

export type Experience = {
  company: string;
  role: string;
  period: string;
  current: boolean;
  url?: string;
};

export const experience: Experience[] = [
  {
    company: "Inovara",
    role: "CEO & Founder",
    period: "Present",
    current: true,
    url: "https://inovara.net/",
  },
  {
    company: "Oraixen",
    role: "Co-Founder",
    period: "Present",
    current: true,
    url: "https://oraixen.com/",
  },
  { company: "Duvdu", role: "Senior Software Engineer", period: "Mar 2026 – Aug 2026", current: false },
  { company: "MAAT Group", role: "Technical Director", period: "Feb 2025 – Aug 2026", current: false },
  { company: "lookfindr", role: "Senior Full Stack Engineer", period: "Sep 2024 – Nov 2025", current: false },
  { company: "lookfindr", role: "Full Stack Engineer", period: "Sep 2023 – Aug 2024", current: false },
  { company: "Oraixen", role: "Full Stack Engineer", period: "Feb 2023 – Oct 2023", current: false },
  { company: "Techno Space", role: "Instructor", period: "Feb 2023 – Apr 2023", current: false },
  { company: "Techno Space", role: "Full Stack Engineer", period: "Oct 2022 – Feb 2023", current: false },
  { company: "eAswaaq Misr", role: "Full Stack Engineer", period: "Jul 2022 – Sep 2022", current: false },
  { company: "ITShare", role: "Full Stack Engineer", period: "May 2021 – Nov 2021", current: false },
];

export const stats = [
  { value: "CEO & Founder", label: "Inovara" },
  { value: "Co-Founder", label: "Oraixen" },
  { value: "2", label: "Companies" },
  { value: `${projects.length}`, label: "Products Built" },
] as const;
