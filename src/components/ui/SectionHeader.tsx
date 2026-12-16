type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
  titleId?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  index,
  titleId,
}: SectionHeaderProps) {
  return (
    <div className="mb-stack-lg grid grid-cols-12 items-end gap-gutter md:mb-16">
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
        <h2
          id={titleId}
          className="font-display text-display-lg-mobile tracking-tight text-on-surface md:text-display-lg"
        >
          {title}
        </h2>
      </div>

      {(description || index) && (
        <div className="col-span-12 flex flex-col gap-stack-md lg:col-span-4 lg:items-end lg:text-right">
          {description && (
            <p className="max-w-md font-body text-body-md leading-relaxed text-on-surface-variant/90 lg:ml-auto">
              {description}
            </p>
          )}
          {index && (
            <span
              className="hidden font-display text-[clamp(4rem,8vw,5rem)] leading-none text-outline-variant/20 lg:block"
              aria-hidden="true"
            >
              {index}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
