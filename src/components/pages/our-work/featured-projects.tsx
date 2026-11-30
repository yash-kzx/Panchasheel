"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ProjectCard } from "./project-card";
import { FEATURED_PROJECTS } from "@/lib/projects-data";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="py-16 lg:py-24 bg-brand-warm"
      aria-labelledby="featured-projects-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <Reveal direction="up">
            <SectionLabel>Selected Projects</SectionLabel>
          </Reveal>
          <Reveal direction="up">
            <h2
              id="featured-projects-heading"
              className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-brand-charcoal"
            >
              A closer look at our work
              <br />
              across India.
            </h2>
          </Reveal>
          <Reveal direction="up">
            <p className="mt-4 text-[0.95rem] lg:text-[1.05rem] leading-[1.6] text-brand-slate">
              A representative selection of our project experience across
              India&apos;s infrastructure and industrial landscape.
            </p>
          </Reveal>

          {/* Placeholder notice banner */}
          <Reveal direction="up">
            <div
              className="mt-6 flex items-start gap-3 border border-amber-200 bg-amber-50 px-5 py-4 rounded-sm"
              role="note"
            >
              <div
                className="mt-0.5 flex-shrink-0 h-3.5 w-3.5 rounded-full border-2"
                style={{ borderColor: "#9e7a20" }}
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-amber-800">
                <strong>Project details pending confirmation.</strong> The
                structural framework below is ready for verified project data.
                Actual project images, client names, and locations will replace
                these placeholders once documentation is confirmed.
              </p>
            </div>
          </Reveal>
        </div>

        {/* 3-column responsive project grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={0.04 + index * 0.07}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
