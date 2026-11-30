"use client";

import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { SectionLabel } from "@/components/ui/section-label";
import { STATS } from "@/lib/constants";

export function WorkStats() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 lg:py-20"
      aria-labelledby="work-stats-heading"
    >
      {/* Subtle topographic contour decoration */}
      <div
        className="pointer-events-none absolute inset-0 hidden sm:block"
        aria-hidden="true"
      >
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1440 400"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-100 200 Q300 160 600 180 Q900 200 1200 170 Q1350 155 1540 165"
            stroke="#1a2436"
            strokeWidth="0.6"
            opacity="0.02"
          />
          <path
            d="M-100 240 Q350 200 650 220 Q950 240 1250 210 Q1400 195 1540 205"
            stroke="#1a2436"
            strokeWidth="0.5"
            opacity="0.015"
          />
          <g opacity="0.025" transform="translate(1300, 80)">
            <line x1="-10" y1="0" x2="10" y2="0" stroke="#1a2436" strokeWidth="0.5" />
            <line x1="0" y1="-10" x2="0" y2="10" stroke="#1a2436" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="4" stroke="#1a2436" strokeWidth="0.4" fill="none" />
          </g>
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 lg:items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <SectionLabel>By the Numbers</SectionLabel>
            </Reveal>
            <Reveal direction="up">
              <h2
                id="work-stats-heading"
                className="mt-4 font-bold leading-tight tracking-tight text-brand-charcoal"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
              >
                A portfolio built on{" "}
                <span className="text-brand-accent">measurable results.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal direction="up" delay={0.1}>
              <p className="text-[0.95rem] leading-[1.7] text-brand-slate" style={{ maxWidth: "42ch" }}>
                Every figure on this page reflects confirmed operational data
                from infrastructure, energy, mining and development projects
                executed across India.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Gold rule */}
        <Reveal direction="up">
          <div
            className="h-px mb-8"
            style={{
              background:
                "linear-gradient(to right, #9e7a20 0%, rgba(158,122,32,0.25) 40%, transparent 100%)",
            }}
            aria-hidden="true"
          />
        </Reveal>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => {
            const borders = [
              "",
              "border-t sm:border-t-0 sm:border-l",
              "border-t lg:border-t-0 lg:border-l",
              "border-t sm:border-l lg:border-t-0",
            ];
            return (
              <div
                key={stat.label}
                className={`py-6 sm:px-6 sm:py-8 lg:px-7 lg:py-0 ${borders[i]}`}
                style={{ borderColor: "rgba(26,36,54,0.08)" }}
              >
                <Reveal direction="up" delay={0.05 + i * 0.08}>
                  <span
                    className="block text-[0.6rem] font-semibold tracking-[0.25em] text-brand-concrete mb-3"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="font-bold leading-none tracking-tight text-brand-charcoal"
                    style={{
                      fontSize: "clamp(2.25rem, 3.5vw, 3rem)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    <CountUp
                      value={stat.value}
                      suffix={stat.suffix}
                      staticValue={stat.staticValue}
                    />
                  </p>
                  <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-accent">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-[0.875rem] leading-relaxed text-brand-slate">
                    {stat.description}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
