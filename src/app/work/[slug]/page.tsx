import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import CtaBand from "@/components/ui/CtaBand";
import ArticleHeader from "@/components/ui/ArticleHeader";
import Icon from "@/components/ui/Icon";
import TechTag from "@/components/ui/TechTag";
import { SITE } from "@/lib/constants";
import { getAdjacentProjects, getProject, getProjectImageBackground, projects } from "@/lib/projects";
import { breadcrumbJsonLd, buildPageMetadata, creativeWorkJsonLd } from "@/lib/seo";
import Footer from "@/components/layout/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };

  return buildPageMetadata({
    title: `${project.title} | ${SITE.name} (${SITE.nameAr})`,
    description: project.description,
    path: `/work/${project.slug}`,
    image: project.image,
  });
}

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const stack = project.stack ?? project.tags;
  const liveSites = project.sites ?? [];
  const metaItems = [
    project.role && { label: "Role", value: project.role },
    project.timeline && { label: "Timeline", value: project.timeline },
    project.status && { label: "Status", value: project.status },
    { label: "Category", value: project.category },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <main className="page-main">
      <JsonLd
        data={[
          creativeWorkJsonLd(project),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />

      <section className="px-6 pb-stack-lg md:px-margin-desktop">
        <Link href="/work" className="section-cta-link group mb-stack-lg inline-flex items-center gap-2">
          <Icon
            name="arrow_forward"
            size={16}
            className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
          />
          All work
        </Link>
        <div
          className="relative aspect-[16/10] w-full overflow-hidden border border-outline-variant/70 md:aspect-[21/9] md:max-h-[420px]"
          style={{ backgroundColor: getProjectImageBackground(project) }}
        >
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            className="object-contain p-5 sm:p-6 md:p-10"
            sizes="(max-width: 768px) 100vw, 1200px"
            priority
          />
        </div>
      </section>

      <section className="border-b border-outline-variant/50 px-6 pb-stack-lg md:px-margin-desktop">
        <div className="w-full">
          <div className="mb-stack-sm flex items-center gap-stack-md">
            <span
              className="section-accent-line hidden h-px w-14 shrink-0 bg-gradient-to-r from-primary-container to-transparent md:block"
              aria-hidden="true"
            />
            <span className="font-ui text-ui-label uppercase tracking-[0.32em] text-primary">
              Project
            </span>
          </div>
          <h1 className="mb-stack-md font-display text-display-lg-mobile leading-[0.95] tracking-tight text-on-surface md:text-display-lg">
            {project.title}
          </h1>
          <p className="mb-stack-lg max-w-3xl font-body text-body-lg leading-relaxed text-on-surface-variant">
            {project.description}
          </p>
          <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/40 pt-stack-md sm:grid-cols-4 sm:gap-6">
            {metaItems.map(({ label, value }) => (
              <div key={label}>
                <p className="mb-1.5 font-ui text-[11px] uppercase tracking-[0.18em] text-on-surface-variant/65">
                  {label}
                </p>
                <p className="font-ui text-ui-label uppercase tracking-[0.08em] text-on-surface">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="grid w-full grid-cols-12 gap-gutter">
          <div className="col-span-12 space-y-stack-xl lg:col-span-8">
            <article>
              <ArticleHeader eyebrow="Summary" title="Overview" />
              <div className="max-w-3xl space-y-stack-md font-body text-body-lg leading-relaxed text-on-surface-variant">
                {project.overview ? (
                  project.overview.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))
                ) : (
                  <p>{project.description}</p>
                )}
              </div>
            </article>

            {project.architecture && (
              <article>
                <ArticleHeader eyebrow="Structure" title="How it works" />
                <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
                  {project.architecture.map(({ icon, title, description }) => (
                    <div key={title} className="surface-card p-stack-lg">
                      <Icon name={icon} size={28} className="mb-4 text-primary" />
                      <h3 className="mb-stack-sm font-ui text-ui-label uppercase tracking-[0.12em] text-on-surface">
                        {title}
                      </h3>
                      <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            )}

            {project.results && (
              <article>
                <ArticleHeader eyebrow="Highlights" title="At a glance" />
                <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 md:grid-cols-3">
                  {project.results.map(({ value, label }) => (
                    <div key={label} className="stat-panel text-left">
                      <div className="mb-2 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none tracking-tight text-primary">
                        {value}
                      </div>
                      <div className="font-ui text-ui-label uppercase tracking-[0.16em] text-on-surface-variant/80">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )}

            {project.dashboardFeatures && (
              <article>
                <ArticleHeader eyebrow="Product" title="Platform modules" />
                <p className="mb-stack-lg max-w-3xl font-body text-body-md leading-relaxed text-on-surface-variant">
                  Operational modules supporting sourcing, sales, logistics, CRM, and team
                  coordination across the platform.
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.dashboardFeatures.map((feature) => (
                    <TechTag key={feature}>{feature}</TechTag>
                  ))}
                </div>
              </article>
            )}
          </div>

          <aside className="col-span-12 lg:col-span-4">
            <div className="sticky top-32 space-y-stack-lg">
              <div className="surface-card p-stack-lg">
                <ArticleHeader eyebrow="Stack" title="Built with" className="mb-stack-md" />
                <div className="flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </div>
              </div>

              {(liveSites.length > 0 || project.privateSites?.length) && (
                <div className="flex flex-col gap-stack-sm">
                  <p className="font-ui text-ui-label uppercase tracking-[0.16em] text-on-surface-variant/70">
                    Links
                  </p>
                  {liveSites.map(({ label, url }) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-card group flex items-center justify-between px-5 py-4 transition-colors hover:border-primary/45"
                    >
                      <span className="font-ui text-ui-label uppercase tracking-[0.12em] text-on-surface transition-colors group-hover:text-primary">
                        {label}
                      </span>
                      <Icon
                        name="open_in_new"
                        size={18}
                        className="text-primary/80 transition-colors group-hover:text-primary"
                      />
                    </a>
                  ))}
                  {project.privateSites?.map(({ label }) => (
                    <div
                      key={label}
                      aria-disabled="true"
                      title="Private. Authentication required."
                      className="flex cursor-not-allowed items-center justify-between border border-outline-variant/70 bg-surface-container-high/80 px-5 py-4 opacity-70"
                    >
                      <span className="font-ui text-ui-label uppercase tracking-[0.12em] text-on-surface-variant">
                        {label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-on-surface-variant">
                        Private
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <Link href="/contact" className="hero-cta-primary flex items-center justify-center gap-2">
                Connect with Omar
                <Icon name="arrow_forward" size={18} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-outline-variant/70">
        <div className="grid grid-cols-1 divide-y divide-outline-variant/70 md:grid-cols-2 md:divide-x md:divide-y-0">
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="group flex flex-col items-start px-6 py-stack-lg transition-colors hover:bg-surface-container-low/70 md:px-margin-desktop"
            >
              <span className="mb-2 font-ui text-ui-label uppercase tracking-[0.16em] text-on-surface-variant/70">
                Previous
              </span>
              <span className="font-display text-headline-md tracking-tight text-on-surface transition-colors group-hover:text-primary">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-col items-end px-6 py-stack-lg transition-colors hover:bg-surface-container-low/70 md:px-margin-desktop"
            >
              <span className="mb-2 font-ui text-ui-label uppercase tracking-[0.16em] text-on-surface-variant/70">
                Next
              </span>
              <span className="font-display text-headline-md tracking-tight text-on-surface transition-colors group-hover:text-primary">
                {next.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <CtaBand
        eyebrow="Connect"
        title={`Say hello to ${SITE.name}`}
        description={`${SITE.availability}. Reach out if you'd like to connect.`}
      />
      <Footer variant="default" />
    </main>
  );
}
