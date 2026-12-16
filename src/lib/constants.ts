export const SITE = {
  name: "Omar Henidi",
  nameAr: "عمر هنيدي",
  title: "CEO & Founder · Entrepreneur",
  heroTagline: "CEO & Founder of Inovara · Co-Founder of Oraixen",
  seoDescription:
    "Omar Henidi (عمر هنيدي) — CEO & Founder of Inovara and Co-Founder of Oraixen. Entrepreneur building brands and technology companies from Cairo, Egypt.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://omarhenidi.com",
  email: "omarhenidi@gmail.com",
  phone: "+201004753538",
  location: "Cairo, Egypt",
  availability: "Building companies from Cairo",
  socialUsername: "omarhenidi",
  alternateNames: ["عمر هنيدي", "Omar Henidi", "عمر هنيدى"] as const,
  personSameAs: [
    "https://www.linkedin.com/in/omarhenidi",
    "https://www.instagram.com/omarhenidi",
    "https://x.com/omarhenidi",
    "https://github.com/omarhenidi",
    "https://inovara.net/",
    "https://oraixen.com/",
  ],
  resumeUrl: "https://www.linkedin.com/in/omarhenidi",
  image: "/images/portrait.jpg",
  imageWebp: "/images/portrait.webp",
  imageWebp2x: "/images/portrait-2x.webp",
  ogImage: "/og-image.png",
  icon: "/icon.png",
  imageWidth: 682,
  imageHeight: 1024,
  imageWidth2x: 1364,
} as const;

export const PAGE_COPY = {
  aboutDescription: `${SITE.name} (${SITE.nameAr}) — CEO & Founder of Inovara, Co-Founder of Oraixen, and entrepreneur based in ${SITE.location}. Building brands and technology companies across e-commerce, SaaS, and operations.`,
  workDescription: `Work by ${SITE.name} (${SITE.nameAr}) — Inovara and Oraixen companies, portfolio brands, and platforms across SaaS, e-commerce, healthcare, fintech, and industrial markets.`,
  contactDescription: `Connect with ${SITE.name} (${SITE.nameAr}), CEO & Founder of Inovara and Co-Founder of Oraixen, based in ${SITE.location}.`,
  contactIntro:
    "Want to reach Omar — about Inovara, Oraixen, or a venture conversation? Send a message.",
} as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: `https://www.linkedin.com/in/${SITE.socialUsername}` },
  { label: "Twitter", href: `https://x.com/${SITE.socialUsername}` },
  { label: "Instagram", href: `https://www.instagram.com/${SITE.socialUsername}` },
  { label: "GitHub", href: `https://github.com/${SITE.socialUsername}` },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export const MENU_LINKS: {
  label: string;
  href: string;
  external?: boolean;
}[] = [
  ...NAV_LINKS,
  { label: "LinkedIn", href: SITE.resumeUrl, external: true },
];

export const WORK_FILTERS = [
  "All Projects",
  "SaaS",
  "E-commerce",
  "Fintech",
  "EdTech",
  "Healthcare",
  "Entertainment",
  "Industrial",
] as const;

export type WorkFilter = (typeof WORK_FILTERS)[number];

export const CURRENT_YEAR = new Date().getFullYear();
