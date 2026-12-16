import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeader from "@/components/ui/SectionHeader";
import TechTag from "@/components/ui/TechTag";

const PILLARS = [
  {
    index: "01",
    title: "Company Building",
    description:
      "Founding, directing, and growing ventures — from brand and market focus to day-to-day leadership.",
    skills: ["Venture Building", "Brand Direction", "Operations", "Team Leadership"],
  },
  {
    index: "02",
    title: "Product Leadership",
    description:
      "Turning business priorities into products that hold up under real customers and real operations.",
    skills: ["Product Direction", "System Architecture", "Go-to-Market", "Delivery"],
  },
  {
    index: "03",
    title: "Technical Depth",
    description:
      "Hands-on full-stack capability behind the companies and platforms Omar builds and operates.",
    skills: ["React / Next.js", "Laravel", "TypeScript", "MySQL"],
  },
] as const;

const CAPABILITIES = [
  { label: "CEO & Founder", detail: "Inovara" },
  { label: "Co-Founder", detail: "Oraixen" },
  { label: "Entrepreneur", detail: "Cairo · MENA" },
] as const;

export default function TechnicalFoundation() {
  return (
    <section
      className="border-t border-outline-variant bg-surface-container-lowest px-6 py-section-padding-mobile md:px-margin-desktop md:py-section-padding-desktop"
      aria-labelledby="technical-foundation-heading"
    >
      <div className="w-full">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Founder Edge"
            title="How he leads"
            description="Company building, product leadership, and the technical depth behind the ventures."
            index="04"
            titleId="technical-foundation-heading"
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          {PILLARS.map((pillar, index) => (
            <RevealOnScroll
              key={pillar.title}
              delay={100 * (index + 1)}
              className={index === 2 ? "md:col-span-12" : "md:col-span-6"}
            >
              <article className="stack-pillar group flex h-full flex-col border border-outline-variant/70 bg-surface-container-low p-stack-lg transition-all duration-500 md:p-8">
                <div className="mb-stack-md flex items-start justify-between gap-4">
                  <div>
                    <span className="mb-3 block font-mono text-tech-tag uppercase tracking-widest text-primary/70">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-headline-md text-on-surface">{pillar.title}</h3>
                  </div>
                  <div className="section-card-line h-px w-12 shrink-0 bg-outline-variant transition-all duration-500 group-hover:w-20 group-hover:bg-primary-container" />
                </div>
                <p className="mb-stack-lg flex-1 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {pillar.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <TechTag
                      key={skill}
                      className="transition-colors duration-300 group-hover:border-primary/30 group-hover:text-on-surface"
                    >
                      {skill}
                    </TechTag>
                  ))}
                </div>
              </article>
            </RevealOnScroll>
          ))}

          <RevealOnScroll delay={400} className="md:col-span-12">
            <div className="grid grid-cols-1 gap-stack-md border border-outline-variant bg-surface-container p-stack-lg md:grid-cols-3 md:gap-0 md:p-8">
              {CAPABILITIES.map(({ label, detail }, capIndex) => (
                <div
                  key={label}
                  className={`flex flex-col gap-2 ${
                    capIndex > 0
                      ? "border-t border-outline-variant/40 pt-stack-md md:border-l md:border-t-0 md:pl-stack-lg md:pt-0"
                      : ""
                  }`}
                >
                  <span className="font-ui text-ui-label uppercase tracking-widest text-primary">
                    {label}
                  </span>
                  <span className="font-mono text-tech-tag uppercase tracking-wide text-on-surface-variant">
                    {detail}
                  </span>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
