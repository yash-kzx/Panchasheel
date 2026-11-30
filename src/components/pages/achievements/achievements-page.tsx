"use client";

import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Shield from "lucide-react/dist/esm/icons/shield";
import Award from "lucide-react/dist/esm/icons/award";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import BarChart3 from "lucide-react/dist/esm/icons/bar-chart-3";
import Layers from "lucide-react/dist/esm/icons/layers";
import Globe from "lucide-react/dist/esm/icons/globe";
import CheckCircle from "lucide-react/dist/esm/icons/check-circle";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { CertCard } from "./cert-card";
import {
  CERTIFICATIONS,
  REGISTRATIONS,
  ACHIEVEMENTS,
  type AchievementEntry,
} from "@/lib/achievements-data";
import { CONTACT } from "@/lib/constants";

/* ================================================================
   ACHIEVEMENT ICON MAP
   ================================================================ */
const ACHIEVEMENT_ICONS: Record<AchievementEntry["category"], React.ElementType> = {
  milestone: BarChart3,
  recognition: Award,
  partnership: Globe,
  sector: Layers,
};

/* ================================================================
   HERO SECTION
   ================================================================ */
function AchievementsHero() {
  return (
    <section
      className="relative overflow-hidden bg-brand-charcoal pt-[104px]"
      aria-label="Achievements & Certifications introduction"
    >
      {/* Engineering grid overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Amber accent — bottom rule */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(to right, #9e7a20 0%, #9e7a2000 55%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-20">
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
                Credentials &amp; Compliance
              </span>
            </div>
          </Reveal>

          {/* H1 */}
          <Reveal direction="up">
            <h1
              className="font-bold leading-[1.06] tracking-tight text-white"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                fontFamily: "var(--font-heading)",
              }}
            >
              Achievements &amp;{" "}
              <span style={{ color: "#b8b5b0" }}>Certifications</span>
            </h1>
          </Reveal>

          {/* Subtitle */}
          <Reveal direction="up">
            <p
              className="mt-4 text-base font-medium"
              style={{ color: "rgba(184,181,176,0.75)", maxWidth: "52ch" }}
            >
              Our Commitment to Quality, Compliance &amp; Excellence
            </p>
          </Reveal>

          {/* Body */}
          <Reveal direction="up">
            <p
              className="mt-7 leading-[1.75] text-sm lg:text-base"
              style={{
                maxWidth: "58ch",
                color: "rgba(184,181,176,0.70)",
                fontFamily: "var(--font-inter, sans-serif)",
              }}
            >
              Panchasheel Geo Infra Solutions is committed to operating at the
              highest professional standards in every survey engagement.
              Formal registrations, regulatory compliance, and a track record
              of successful project delivery underpin the trust placed in us
              by infrastructure developers, government bodies, and engineering
              consultants across India.
            </p>
          </Reveal>

          {/* Key pillars */}
          <Reveal direction="up">
            <div className="mt-10 flex flex-wrap gap-6">
              {[
                { icon: Shield, text: "Regulatory Compliance" },
                { icon: CheckCircle, text: "Quality Delivery" },
                { icon: MapPin, text: "PAN India Operations" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  <Icon
                    className="h-4 w-4 flex-shrink-0"
                    style={{ color: "#9e7a20" }}
                    aria-hidden="true"
                  />
                  {text}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   CERTIFICATIONS & COMPLIANCE SECTION
   ================================================================ */
function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-16 lg:py-24 bg-brand-warm"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <Reveal direction="up">
            <SectionLabel>Certifications &amp; Compliance</SectionLabel>
          </Reveal>
          <Reveal direction="up">
            <h2
              id="certifications-heading"
              className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-brand-charcoal"
            >
              Formal credentials &amp;
              <br />
              regulatory standing.
            </h2>
          </Reveal>
          <Reveal direction="up">
            <p className="mt-4 text-[0.95rem] lg:text-[1.05rem] leading-[1.6] text-brand-slate">
              Our registrations and certifications reflect Panchasheel&apos;s
              commitment to operating within the full regulatory framework for
              professional geospatial services in India.
            </p>
          </Reveal>
        </div>

        {/* Certificate grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((entry, index) => (
            <CertCard
              key={entry.id}
              entry={entry}
              delay={0.05 + index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   REGISTRATIONS & EMPANELMENTS SECTION
   ================================================================ */
function RegistrationsSection() {
  return (
    <section
      id="registrations"
      className="py-16 lg:py-24 bg-brand-charcoal"
      aria-labelledby="registrations-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <Reveal direction="up">
            <SectionLabel>Registrations &amp; Empanelments</SectionLabel>
          </Reveal>
          <Reveal direction="up">
            <h2
              id="registrations-heading"
              className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-white"
            >
              Verified registrations &amp;
              <br />
              approved vendor status.
            </h2>
          </Reveal>
          <Reveal direction="up">
            <p className="mt-4 text-[0.95rem] lg:text-[1.05rem] leading-[1.6] text-brand-concrete">
              Panchasheel Geo Infra Solutions maintains active registrations
              with government and regulatory bodies, ensuring eligibility and
              compliance for public-sector and infrastructure project engagement.
            </p>
          </Reveal>
        </div>

        {/* Registration list — editorial stacked style matching Technology section */}
        <div className="space-y-0">
          {REGISTRATIONS.map((reg, index) => (
            <Reveal key={reg.id} direction="up" delay={0.05 + index * 0.07}>
              <article
                className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-t items-start pl-5"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                {/* Amber left accent */}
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

                {/* Title + body */}
                <div className="md:col-span-4">
                  <h3 className="text-base font-bold text-white transition-colors duration-200 group-hover:text-brand-accent leading-snug">
                    {reg.title}
                  </h3>
                  <p className="text-xs text-brand-concrete mt-1">
                    {reg.registrationBody}
                  </p>
                  {reg.registrationNumber && (
                    <p className="text-xs font-mono text-brand-stone mt-1">
                      {reg.registrationNumber}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="md:col-span-6">
                  <p className="text-[0.92rem] leading-[1.6] text-brand-concrete">
                    {reg.description}
                  </p>
                  {reg.placeholder && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-amber-700/40 bg-amber-900/20 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-amber-400">
                      Pending confirmation
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   ACHIEVEMENTS & RECOGNITION SECTION
   ================================================================ */
function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-16 lg:py-24 bg-brand-warm"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <Reveal direction="up">
            <SectionLabel>Achievements &amp; Recognition</SectionLabel>
          </Reveal>
          <Reveal direction="up">
            <h2
              id="achievements-heading"
              className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-brand-charcoal"
            >
              A track record built on
              <br />
              consistent field performance.
            </h2>
          </Reveal>
          <Reveal direction="up">
            <p className="mt-4 text-[0.95rem] lg:text-[1.05rem] leading-[1.6] text-brand-slate">
              Every project milestone, geographic reach, and sector capability
              listed here reflects confirmed operational data. We do not publish
              unverified claims.
            </p>
          </Reveal>
        </div>

        {/* Achievement cards — 2-col on tablet, 3-col on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((ach, index) => {
            const Icon = ACHIEVEMENT_ICONS[ach.category];
            return (
              <Reveal key={ach.id} direction="up" delay={0.04 + index * 0.06}>
                <article
                  className="group relative flex flex-col bg-white border border-border p-7 overflow-hidden transition-shadow duration-300 hover:shadow-md"
                  aria-label={ach.title}
                >
                  {/* Amber top accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 bg-brand-accent origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  {/* Icon + metric */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded"
                      style={{
                        backgroundColor: "rgba(158,122,32,0.1)",
                        border: "1px solid rgba(158,122,32,0.2)",
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: "#9e7a20" }}
                        aria-hidden="true"
                      />
                    </div>

                    {ach.metric && (
                      <div className="text-right">
                        <span
                          className="block font-bold leading-none text-brand-charcoal"
                          style={{
                            fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                            fontFamily: "var(--font-heading)",
                          }}
                        >
                          {ach.metric}
                        </span>
                        {ach.metricLabel && (
                          <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand-concrete mt-0.5 block">
                            {ach.metricLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-brand-charcoal leading-snug mb-3 group-hover:text-brand-accent transition-colors duration-200">
                    {ach.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-brand-slate flex-1">
                    {ach.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   CLOSING CTA SECTION
   ================================================================ */
function AchievementsCTA() {
  return (
    <section
      className="relative py-20 lg:py-28 bg-brand-charcoal overflow-hidden"
      aria-labelledby="achievements-cta-heading"
    >
      {/* Subtle engineering grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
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
        <div className="max-w-2xl">
          <Reveal direction="up">
            <SectionLabel>Work with Us</SectionLabel>
          </Reveal>

          <Reveal direction="up">
            <h2
              id="achievements-cta-heading"
              className="mt-5 font-bold leading-tight tracking-tight text-white"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
            >
              Ready to begin your
              <br />
              next survey project?
            </h2>
          </Reveal>

          <Reveal direction="up">
            <p className="mt-6 text-base leading-relaxed text-brand-concrete max-w-lg">
              Whether you need Drone Survey, DGPS control, LiDAR corridor
              mapping, or any other geospatial service — our team is equipped
              and ready. Contact us with your project scope for a detailed
              technical proposal and quotation.
            </p>
          </Reveal>

          <Reveal direction="up">
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hero-cta-primary"
                style={{
                  background: "linear-gradient(135deg, #9e7a20 0%, #7a5e18 100%)",
                  letterSpacing: "0.02em",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
              >
                Request a Quote
                <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={`tel:${CONTACT.phone[0].replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold transition-all duration-200 hero-cta-secondary"
                style={{
                  border: "1px solid rgba(255,255,255,0.28)",
                  color: "rgba(255,255,255,0.85)",
                  letterSpacing: "0.02em",
                }}
              >
                {CONTACT.phone[0]}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   MAIN PAGE EXPORT
   ================================================================ */
export function AchievementsPageContent() {
  return (
    <>
      <AchievementsHero />
      <CertificationsSection />
      <RegistrationsSection />
      <AchievementsSection />
      <AchievementsCTA />
    </>
  );
}
