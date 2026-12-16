import type { Metadata } from "next";
import Link from "next/link";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import ArticleHeader from "@/components/ui/ArticleHeader";
import CtaBand from "@/components/ui/CtaBand";
import Icon from "@/components/ui/Icon";
import PageHeader from "@/components/ui/PageHeader";
import PortraitImage from "@/components/ui/PortraitImage";
import ProfileIdentity from "@/components/ui/ProfileIdentity";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeader from "@/components/ui/SectionHeader";
import TechTag from "@/components/ui/TechTag";
import { SITE, PAGE_COPY } from "@/lib/constants";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { experience, stats } from "@/lib/projects";

export const metadata: Metadata = buildPageMetadata({
  title: `About | ${SITE.name} - ${SITE.nameAr}`,
  description: PAGE_COPY.aboutDescription,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="page-main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="page-intro">
        <div className="w-full">
          <PageHeader
            eyebrow="Profile"
            title="About Omar"
            description={SITE.heroTagline}
            descriptionVariant="compact"
            className="mb-stack-lg md:mb-12"
          />
          <div className="about-profile-grid grid grid-cols-1 items-stretch gap-gutter lg:grid-cols-12">
            <figure className="surface-card relative overflow-hidden p-2 lg:col-span-5 lg:flex lg:min-h-0">
              <div className="relative mx-auto w-full max-w-[682px] bg-surface-container-low lg:mx-0 lg:h-full lg:w-full lg:max-w-none">
                <PortraitImage
                  priority
                  sizes="(max-width: 1024px) 100vw, min(42vw, 682px)"
                  className="portrait-photo aspect-[682/1024] w-full object-cover object-[center_8%] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                />
              </div>
            </figure>

            <div className="flex min-h-0 flex-col gap-stack-lg lg:col-span-7 lg:justify-between lg:gap-6 xl:gap-8">
              <ProfileIdentity showEyebrow={false} className="shrink-0" />

              <div className="about-profile-copy flex flex-1 flex-col justify-center space-y-stack-md lg:space-y-4 xl:space-y-5">
                <p className="about-bio-text font-body text-body-lg leading-relaxed text-on-surface-variant">
                  Omar Henidi is CEO &amp; Founder of{" "}
                  <a
                    href="https://inovara.net/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface underline decoration-outline-variant/50 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                  >
                    Inovara
                  </a>
                  , where he builds and grows brands across e-commerce, SaaS, retail, and industrial
                  markets — and Co-Founder of{" "}
                  <a
                    href="https://oraixen.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface underline decoration-outline-variant/50 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                  >
                    Oraixen
                  </a>
                  , a technology company delivering web, mobile, and AI platforms.
                </p>
                <p className="about-bio-text font-body text-body-lg leading-relaxed text-on-surface-variant">
                  He believes most startups don&apos;t fail because they can&apos;t build software —
                  they fail when the product gets slow, fragile, and expensive to change just as
                  traction arrives. That view comes from leading products that had to hold up under
                  real customers and real operations, not just look good in a demo.
                </p>
                <p className="about-bio-text font-body text-body-lg leading-relaxed text-on-surface-variant">
                  His work spans SaaS, commerce, logistics, CRM, and certification platforms —
                  including a sourcing system serving 1,000+ clients across 13 operational modules,
                  and a salon-management SaaS with booking, payments, inventory, and analytics.
                </p>
                <p className="about-bio-text font-body text-body-lg leading-relaxed text-on-surface-variant">
                  Based in Cairo, Omar works as an entrepreneur — connecting brand strategy with the
                  engineering that has to carry it, and building companies and products meant to
                  last.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-stack-lg border-t border-outline-variant/30 pt-stack-lg">
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-body text-body-md text-on-surface transition-colors hover:text-primary"
                >
                  {SITE.email}
                </a>
                <Link href="/work" className="section-cta-link group inline-flex items-center gap-2">
                  View work
                  <Icon name="arrow_forward" size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={SITE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="section-cta-link group inline-flex items-center gap-2"
                >
                  LinkedIn
                  <Icon name="open_in_new" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-outline-variant/70 bg-surface-container-low/90 px-6 py-section-padding-mobile md:px-margin-desktop md:py-section-padding-desktop">
        <div className="w-full">
          <SectionHeader
            eyebrow="At a glance"
            title="Highlights"
            description="The roles and focus that define how Omar builds companies and products."
            index="01"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-gutter md:grid-cols-4">
            {stats.map(({ value, label }, index) => (
              <RevealOnScroll key={label} delay={index * 80}>
                <div className="stat-panel flex h-full min-h-[7.5rem] flex-col items-center justify-center px-3 py-5 sm:min-h-[8.5rem] sm:px-4 md:p-stack-lg">
                  <span className="mb-2.5 text-center font-display text-[clamp(1.15rem,3.2vw,2.35rem)] leading-[1.1] tracking-tight text-primary sm:mb-3">
                    {value}
                  </span>
                  <span className="text-center font-ui text-[11px] uppercase tracking-[0.18em] text-on-surface-variant/80 sm:text-ui-label">
                    {label}
                  </span>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="journey-heading">
        <div className="w-full">
          <SectionHeader
            eyebrow="Background"
            title="Journey"
            description="From early engineering roles to founding Inovara and co-founding Oraixen — a path shaped by shipping real products."
            index="02"
            titleId="journey-heading"
          />
          <div className="mx-auto max-w-5xl">
            <JourneyTimeline items={experience} />
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant bg-surface-container-highest px-6 py-section-padding-mobile md:px-margin-desktop md:py-section-padding-desktop">
        <div className="w-full">
          <SectionHeader
            eyebrow="Focus"
            title="How he builds"
            description="Entrepreneurship and technical craft working as one system — not separate tracks."
            index="03"
          />
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            <RevealOnScroll>
              <div className="surface-card h-full p-stack-lg md:p-8">
                <ArticleHeader eyebrow="Venture" title="Entrepreneurship" className="mb-6" />
                <div className="flex flex-wrap gap-2">
                  {[
                    "Company Building",
                    "Brand Direction",
                    "Product Leadership",
                    "Operations",
                    "Team Leadership",
                    "Go-to-Market",
                  ].map((skill) => (
                    <TechTag key={skill}>{skill}</TechTag>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <div className="surface-card h-full p-stack-lg md:p-8">
                <ArticleHeader eyebrow="Craft" title="Technical Depth" className="mb-6" />
                <div className="flex flex-wrap gap-2">
                  {[
                    "React / Next.js",
                    "PHP Laravel",
                    "MySQL",
                    "TypeScript",
                    "CSS / Tailwind",
                    "REST APIs",
                  ].map((skill) => (
                    <TechTag key={skill}>{skill}</TechTag>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="w-full">
          <SectionHeader
            eyebrow="Education"
            title="Foundation"
            description="Formal grounding in software engineering before building companies."
            index="04"
          />
          <RevealOnScroll>
            <div className="surface-card overflow-hidden p-6 md:p-10 lg:p-12">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
                <div className="min-w-0">
                  <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-primary/85">
                    Sep 2019 — May 2023
                  </span>
                  <h3 className="font-display text-headline-md tracking-tight text-on-surface">
                    Sinai University
                  </h3>
                  <p className="mt-2 font-body text-body-lg text-on-surface-variant">
                    Bachelor&apos;s in Computer Software Engineering · Egypt
                  </p>
                </div>
                <span className="shrink-0 font-ui text-ui-label uppercase tracking-[0.2em] text-on-surface-variant/70">
                  Degree
                </span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <CtaBand />
      <Footer variant="minimal" />
    </main>
  );
}
