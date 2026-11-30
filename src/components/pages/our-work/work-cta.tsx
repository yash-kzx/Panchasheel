"use client";

import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { CONTACT } from "@/lib/constants";

export function WorkCTA() {
  return (
    <section
      className="relative py-20 lg:py-28 bg-brand-warm overflow-hidden"
      aria-labelledby="work-cta-heading"
    >
      {/* Subtle topographic decoration */}
      <div
        className="pointer-events-none absolute inset-0 hidden sm:block opacity-40"
        aria-hidden="true"
      >
        <svg
          className="absolute bottom-0 right-0 h-64 w-64 opacity-[0.04]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="90" stroke="#1a2436" strokeWidth="1" />
          <circle cx="100" cy="100" r="70" stroke="#1a2436" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="50" stroke="#1a2436" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="30" stroke="#1a2436" strokeWidth="0.5" />
          <line x1="100" y1="10" x2="100" y2="190" stroke="#1a2436" strokeWidth="0.4" />
          <line x1="10" y1="100" x2="190" y2="100" stroke="#1a2436" strokeWidth="0.4" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left — content */}
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <SectionLabel>Work With Us</SectionLabel>
            </Reveal>

            <Reveal direction="up">
              <h2
                id="work-cta-heading"
                className="mt-5 font-bold leading-tight tracking-tight text-brand-charcoal"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
              >
                Have a project that
                <br />
                demands precision?
              </h2>
            </Reveal>

            <Reveal direction="up">
              <p className="mt-6 text-base leading-relaxed text-brand-slate max-w-lg">
                Let&apos;s discuss your infrastructure, surveying and geospatial
                requirements. Our team is ready to help you move from ground
                data to project-ready deliverables — on time and to engineering
                specification.
              </p>
            </Reveal>

            <Reveal direction="up">
              <div className="mt-10 flex flex-wrap gap-4">
                {/* Primary CTA */}
                <Link
                  href="/#contact"
                  className="hero-cta-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #9e7a20 0%, #7a5e18 100%)",
                    letterSpacing: "0.02em",
                    boxShadow:
                      "0 1px 3px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)",
                  }}
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                </Link>

                {/* Secondary CTA */}
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold transition-all duration-200 border text-brand-charcoal hover:bg-brand-charcoal hover:text-white"
                  style={{
                    borderColor: "rgba(26,36,54,0.3)",
                    letterSpacing: "0.02em",
                  }}
                >
                  Explore Our Services
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right — contact panel */}
          <Reveal direction="up" className="lg:col-span-5">
            <div
              className="border border-border bg-white p-8"
              style={{ boxShadow: "0 1px 8px rgba(26,36,54,0.06)" }}
            >
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-brand-concrete mb-6">
                Get in Touch Directly
              </p>

              <div className="space-y-5">
                {CONTACT.phone.map((phone) => (
                  <div key={phone} className="flex items-start gap-4 border-b border-border pb-5 last:border-0 last:pb-0">
                    <div
                      className="flex-shrink-0 h-9 w-9 flex items-center justify-center"
                      style={{ background: "rgba(158,122,32,0.08)", border: "1px solid rgba(158,122,32,0.2)" }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        style={{ color: "#9e7a20" }}
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.1a16 16 0 006 6l1.46-1.46a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete mb-0.5">
                        Phone
                      </p>
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="text-sm font-semibold text-brand-charcoal hover:text-brand-accent transition-colors"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 h-9 w-9 flex items-center justify-center"
                    style={{ background: "rgba(158,122,32,0.08)", border: "1px solid rgba(158,122,32,0.2)" }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                      style={{ color: "#9e7a20" }}
                      aria-hidden="true"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-sm font-semibold text-brand-charcoal hover:text-brand-accent transition-colors"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
