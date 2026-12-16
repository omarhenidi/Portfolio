import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import TechTag from "@/components/ui/TechTag";
import { getProjectImageBackground, type Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const imageBackground = getProjectImageBackground(project);

  return (
    <Link
      href={`/work/${project.slug}`}
      className="bento-card group overflow-hidden border border-outline-variant/70 bg-surface-container-low"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden border-b border-outline-variant/60 md:aspect-[16/9]"
        style={{ backgroundColor: imageBackground }}
      >
        <Image
          src={project.image}
          alt={project.title}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="eager"
          className="card-img h-full w-full object-contain p-4 transition-transform duration-700 ease-out md:p-6"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="p-stack-lg md:p-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="font-mono text-tech-tag uppercase tracking-[0.12em] text-primary/80">
            {project.role ?? project.category}
          </span>
          <Icon
            name="arrow_outward"
            size={20}
            className="shrink-0 text-primary/70 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
          />
        </div>
        <h3 className="mb-3 font-display text-headline-md tracking-tight text-on-surface">
          {project.title}
        </h3>
        <p className="mb-6 font-body text-body-md leading-relaxed text-on-surface-variant">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <TechTag key={tag}>{tag}</TechTag>
          ))}
        </div>
      </div>
    </Link>
  );
}
