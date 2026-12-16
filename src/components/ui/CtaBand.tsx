import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/lib/constants";

type CtaBandProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
};

export default function CtaBand({
  eyebrow = "Connect",
  title = `Say hello to ${SITE.name}`,
  description = `${SITE.availability}. Reach out if you'd like to connect.`,
  buttonLabel = "Contact",
  buttonHref = "/contact",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-outline-variant/70 bg-surface-container-lowest px-6 py-section-padding-mobile md:px-margin-desktop md:py-section-padding-desktop">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_85%_50%,rgb(63_196_247/0.08),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative w-full">
        <div className="grid grid-cols-12 items-end gap-gutter">
          <div className="col-span-12 lg:col-span-8">
            <div className="mb-stack-sm flex items-center gap-stack-md">
              <span
                className="section-accent-line hidden h-px w-14 shrink-0 bg-gradient-to-r from-primary-container to-transparent md:block"
                aria-hidden="true"
              />
              <span className="font-ui text-ui-label uppercase tracking-[0.32em] text-primary">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-display text-display-lg-mobile leading-tight tracking-tight text-on-surface md:text-display-lg">
              {title}
            </h2>
            {description && (
              <p className="mt-stack-md max-w-2xl font-body text-body-lg leading-relaxed text-on-surface-variant">
                {description}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={buttonHref}
              className="hero-cta-primary inline-flex w-full items-center justify-center gap-2 min-[480px]:w-auto"
            >
              {buttonLabel}
              <Icon name="arrow_forward" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
