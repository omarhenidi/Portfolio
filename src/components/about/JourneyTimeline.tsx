"use client";

import { useEffect, useRef } from "react";
import type { Experience } from "@/lib/projects";

type JourneyTimelineProps = {
  items: Experience[];
};

export default function JourneyTimeline({ items }: JourneyTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>(".journey-item"));

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="journey-timeline relative">
      <div
        className="journey-rail pointer-events-none absolute inset-y-1 left-[0.6875rem] w-px md:left-[0.8125rem]"
        aria-hidden="true"
      />
      <ol ref={listRef} className="relative m-0 list-none p-0">
      {items.map(({ company, role, period, current, url }, index) => {
        const companyNode = url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            {company}
          </a>
        ) : (
          company
        );

        return (
          <li
            key={`${company}-${role}-${period}`}
            className={`journey-item group relative grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0 md:grid-cols-[1.75rem_minmax(7.5rem,10.5rem)_minmax(0,1fr)] md:gap-x-7 md:pb-9 ${
              current ? "journey-item--current" : ""
            }`}
            style={{ transitionDelay: `${Math.min(index * 55, 330)}ms` }}
          >
            <div className="relative z-10 flex justify-center pt-[1.35rem] md:pt-[1.55rem]">
              <span
                className={`journey-node block rounded-full border-background ${
                  current
                    ? "h-3.5 w-3.5 border-[3px] bg-primary shadow-[0_0_0_4px_rgb(63_196_247_/_0.18)]"
                    : "h-2.5 w-2.5 border-2 bg-outline-variant transition-colors duration-300 group-hover:border-primary/50 group-hover:bg-primary"
                }`}
                aria-hidden="true"
              />
            </div>

            <div className="hidden pt-[1.15rem] md:block md:pt-5">
              <time className="block font-mono text-[11px] uppercase tracking-[0.16em] text-primary/90">
                {period}
              </time>
              {current && (
                <span className="mt-2.5 inline-flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.2em] text-tertiary">
                  <span className="h-1.5 w-1.5 rounded-full bg-tertiary" aria-hidden="true" />
                  Current
                </span>
              )}
            </div>

            <article
              className={`journey-card relative min-w-0 overflow-hidden border px-5 py-5 transition-all duration-500 md:px-7 md:py-6 ${
                current
                  ? "border-primary/40 bg-surface-container"
                  : "border-outline-variant/55 bg-surface-container-low/65 group-hover:border-primary/28 group-hover:bg-surface-container"
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                  current ? "via-primary/55 opacity-90" : "via-primary/35 opacity-60"
                }`}
                aria-hidden="true"
              />

              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 md:hidden">
                <time className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/90">
                  {period}
                </time>
                {current && (
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-tertiary/35 bg-tertiary/10 px-2 py-0.5 font-ui text-[10px] uppercase tracking-[0.18em] text-tertiary">
                    <span className="h-1.5 w-1.5 rounded-full bg-tertiary" aria-hidden="true" />
                    Current
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-[1.3rem] leading-tight tracking-tight text-on-surface md:text-[1.55rem]">
                  {companyNode}
                </h3>
                <p className="mt-1.5 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {role}
                </p>
              </div>
            </article>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
