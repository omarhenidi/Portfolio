import Link from "next/link";
import Icon from "@/components/ui/Icon";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PhilosophySection() {
  return (
    <section
      id="venture"
      className="scroll-mt-20 border-y border-outline-variant/70 bg-surface-container-low/90 px-6 py-section-padding-mobile md:scroll-mt-24 md:px-margin-desktop md:py-section-padding-desktop"
      aria-labelledby="philosophy-heading"
    >
      <div className="w-full">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Entrepreneurship"
            title="Building companies"
            index="02"
            titleId="philosophy-heading"
          />
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <p className="mb-stack-lg max-w-4xl font-display text-[clamp(1.65rem,3.2vw,2.75rem)] leading-[1.2] tracking-tight text-on-surface">
            Build brands that last. Lead products that stay strong when traction hits.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <div className="grid grid-cols-12 gap-gutter">
            <p className="col-span-12 font-body text-body-lg leading-relaxed text-on-surface-variant md:col-span-8">
              As CEO &amp; Founder of{" "}
              <a
                href="https://inovara.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface underline decoration-outline-variant/50 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                Inovara
              </a>{" "}
              and Co-Founder of{" "}
              <a
                href="https://oraixen.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface underline decoration-outline-variant/50 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                Oraixen
              </a>
              , Omar builds and operates companies — connecting brand strategy, product decisions,
              and execution so the business can scale.
            </p>
            <div className="col-span-12 flex items-end md:col-span-4 md:justify-end">
              <Link href="/about" className="section-cta-link group inline-flex items-center gap-3">
                More about Omar
                <Icon
                  name="arrow_forward"
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
