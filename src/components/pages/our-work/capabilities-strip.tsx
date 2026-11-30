"use client";

import { Reveal } from "@/components/ui/reveal";
import { CAPABILITIES } from "@/lib/projects-data";
import Crosshair from "lucide-react/dist/esm/icons/crosshair";
import Layers from "lucide-react/dist/esm/icons/layers";
import Globe from "lucide-react/dist/esm/icons/globe";
import Mountain from "lucide-react/dist/esm/icons/mountain";
import Pickaxe from "lucide-react/dist/esm/icons/pickaxe";
import Satellite from "lucide-react/dist/esm/icons/satellite";

const ICONS = [Satellite, Crosshair, Layers, Mountain, Pickaxe, Globe];

export function CapabilitiesStrip() {
  return (
    <section
      className="relative py-16 lg:py-24 bg-brand-charcoal overflow-hidden"
      aria-labelledby="capabilities-heading"
    >
      {/* Engineering grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Amber accent line — top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(to right, #9e7a20 0%, #9e7a2000 55%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14 lg:mb-16">
          <Reveal direction="up">
            <span
              className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.28em] mb-6"
              style={{ color: "#9e7a20" }}
            >
              <span className="block h-px w-5 bg-current" aria-hidden="true" />
              Project Capabilities
            </span>
          </Reveal>

          <Reveal direction="up">
            <h2
              id="capabilities-heading"
              className="text-3xl sm:text-[2.25rem] lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-white"
            >
              Built around precision.
              <br />
              <span style={{ color: "#b8b5b0" }}>Driven by technology.</span>
            </h2>
          </Reveal>

          <Reveal direction="up">
            <p className="mt-5 text-[0.95rem] leading-[1.65] text-brand-concrete max-w-lg">
              Our survey capabilities span the full range of geospatial and
              infrastructure requirements — from sub-centimetre DGPS control
              to high-density LiDAR and drone photogrammetry at scale.
            </p>
          </Reveal>
        </div>

        {/* Capabilities — editorial stacked list (matches existing Technology section pattern) */}
        <div className="space-y-0">
          {CAPABILITIES.map((cap, index) => {
            const Icon = ICONS[index] ?? Crosshair;
            return (
              <Reveal key={cap.id} direction="up" delay={0.04 + index * 0.06}>
                <article
                  className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-t items-center pl-5"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                >
                  {/* Amber left accent bar */}
                  <div
                    className="absolute left-0 inset-y-0 w-0.5 bg-brand-accent origin-top scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100"
                    aria-hidden="true"
                  />

                  {/* Index */}
                  <div className="md:col-span-1">
                    <span
                      className="text-[0.65rem] font-mono text-brand-concrete/60 tabular-nums transition-colors duration-200 group-hover:text-brand-accent"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="hidden md:flex md:col-span-1 items-center">
                    <div
                      className="flex h-9 w-9 items-center justify-center transition-colors duration-200"
                      style={{
                        background: "rgba(158,122,32,0.08)",
                        border: "1px solid rgba(158,122,32,0.15)",
                      }}
                    >
                      <Icon
                        className="h-4 w-4 transition-colors duration-200 group-hover:text-brand-accent"
                        style={{ color: "rgba(158,122,32,0.6)" }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <div className="md:col-span-4">
                    <h3 className="text-base font-bold text-white transition-colors duration-200 group-hover:text-brand-accent leading-snug">
                      {cap.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-6">
                    <p className="text-[0.92rem] leading-[1.6] text-brand-concrete">
                      {cap.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
