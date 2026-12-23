"use client";

import { surveyServices } from "@/lib/survey-services";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ProjectEntry } from "@/lib/projects-data";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import ImageOff from "lucide-react/dist/esm/icons/image-off";

interface ProjectCardProps {
  project: ProjectEntry;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  return (
    <Reveal direction="up" delay={delay}>
      <article
        className="group relative flex flex-col bg-white border border-border overflow-hidden h-full"
        style={{ transition: "box-shadow 0.3s ease" }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 8px 32px rgba(26,36,54,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }}
        aria-label={project.title}
      >
        {/* Amber top accent bar */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 bg-brand-accent z-10 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          aria-hidden="true"
        />

        {/* Image zone */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
          {project.imageUrl ? (
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-brand-warm">
              <ImageOff className="h-8 w-8 text-brand-concrete/40" aria-hidden="true" />
            </div>
          )}

          {/* Category chip */}
          <div className="absolute top-4 left-4 z-10">
            <span
              className="inline-block px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-white"
              style={{ backgroundColor: "rgba(26,36,54,0.82)", backdropFilter: "blur(4px)" }}
            >
              {project.category}
            </span>
          </div>

          {/* Placeholder badge */}
          {project.placeholder && (
            <div className="absolute bottom-4 right-4 z-10">
              <span
                className="inline-block px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wider rounded"
                style={{
                  backgroundColor: "rgba(158,122,32,0.85)",
                  color: "white",
                  backdropFilter: "blur(4px)",
                }}
              >
                Details Pending
              </span>
            </div>
          )}

          {/* Bottom gradient for readability */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(26,36,54,0.6) 0%, transparent 50%)" }}
            aria-hidden="true"
          />
        </div>

        {/* Card body */}
        <div className="flex flex-col flex-1 p-6">
          {/* Title */}
          <h3 className="text-base font-bold text-brand-charcoal leading-snug mb-3 group-hover:text-brand-accent transition-colors duration-200">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm leading-relaxed text-brand-slate flex-1 mb-4">
            {project.description}
          </p>

          {/* Meta — location / year */}
          {(project.location || project.year || project.client) && (
            <div className="pt-4 border-t border-border flex flex-wrap gap-x-5 gap-y-1.5">
              {project.client && (
                <div>
                  <span className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete block">
                    Client
                  </span>
                  <span className="text-xs font-medium text-brand-steel">{project.client}</span>
                </div>
              )}
              {project.location && (
                <div className="flex items-start gap-1">
                  <MapPin className="h-3 w-3 text-brand-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-brand-steel">{project.location}</span>
                </div>
              )}
              {project.year && (
                <div>
                  <span className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete block">
                    Year
                  </span>
                  <span className="text-xs font-medium text-brand-steel">{project.year}</span>
                </div>
              )}
            </div>
          )}

          {project.relatedServices && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
              <span className="text-brand-slate">Related services</span>
              {surveyServices.filter(({ slug }) => project.relatedServices?.includes(slug)).map(({ slug, name }) => (
                <Link
                  key={slug}
                  href={`/services/${slug}`}
                  className="font-semibold text-brand-accent-dark underline underline-offset-4 hover:text-brand-charcoal"
                >
                  {name}
                </Link>
              ))}
            </div>
          )}

          {/* Placeholder notice */}
          {project.placeholder && (
            <p className="mt-4 text-[0.68rem] text-brand-concrete italic leading-snug border-l-2 border-brand-accent/40 pl-3">
              Full project details will be listed here once documentation is confirmed.
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
