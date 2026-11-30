"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export function WorkHero() {
  return (
    <section
      className="relative min-h-[85vh] flex items-end overflow-hidden bg-brand-charcoal"
      aria-label="Our Work — project portfolio introduction"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/services-survey-technologies.jpg"
          alt="Survey drone and GNSS equipment at an active infrastructure project site"
          fill
          className="object-cover object-center"
          style={{ opacity: 0.45 }}
          priority
          sizes="100vw"
        />
        {/* Gradient layers — cinematic treatment */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #1a2436 0%, #1a2436e0 25%, #1a243680 55%, #1a243618 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #1a2436cc 0%, #1a243666 45%, transparent 70%)",
          }}
        />
      </div>

      {/* Engineering grid overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      {/* Amber bottom rule */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, #9e7a20 0%, #9e7a2000 55%)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl w-full px-6 pb-20 pt-40 lg:px-8 lg:pb-28 lg:pt-48">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <Reveal direction="up">
            <div className="flex items-center gap-3 mb-7">
              <span
                className="block h-px w-8 flex-shrink-0"
                style={{ backgroundColor: "#9e7a20" }}
                aria-hidden="true"
              />
              <span
                className="text-[0.625rem] font-semibold uppercase tracking-[0.3em]"
                style={{ color: "#9e7a20" }}
              >
                Project Portfolio&nbsp;/&nbsp;PAN India
              </span>
            </div>
          </Reveal>

          {/* H1 */}
          <Reveal direction="up">
            <h1
              className="font-bold leading-[1.04] tracking-tight text-white"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)",
                fontFamily: "var(--font-heading)",
                textShadow: "0 2px 24px rgba(26,36,54,0.5)",
              }}
            >
              Our Work
            </h1>
          </Reveal>

          {/* Supporting heading */}
          <Reveal direction="up">
            <p
              className="mt-4 font-semibold leading-snug"
              style={{
                fontSize: "clamp(1rem, 1.8vw, 1.35rem)",
                color: "rgba(184,181,176,0.80)",
                fontFamily: "var(--font-heading)",
              }}
            >
              Precision in Every Project.&nbsp;Excellence in Every Detail.
            </p>
          </Reveal>

          {/* Description */}
          <Reveal direction="up">
            <p
              className="mt-6 leading-[1.75]"
              style={{
                maxWidth: "54ch",
                fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
                color: "rgba(184,181,176,0.70)",
                fontFamily: "var(--font-inter, sans-serif)",
              }}
            >
              Explore our project experience across infrastructure, mining,
              transportation, industrial development and geospatial surveying.
              Every project reflects our commitment to accurate data, technical
              expertise and dependable execution.
            </p>
          </Reveal>

          {/* Metadata row */}
          <Reveal direction="up">
            <div
              className="mt-10 flex flex-wrap gap-6 border-t pt-8"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              {[
                { label: "Projects Executed", value: "150+" },
                { label: "Acres Surveyed", value: "1,00,000+" },
                { label: "Service Coverage", value: "PAN India" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p
                    className="text-[0.55rem] font-semibold uppercase tracking-[0.25em] mb-1"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-sm font-bold"
                    style={{ color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-heading)" }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2 opacity-30"
        aria-hidden="true"
      >
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.25em] text-white rotate-90 origin-center">
          Scroll
        </span>
        <div className="w-px h-12 bg-white/40" />
      </div>
    </section>
  );
}
