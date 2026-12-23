"use client";

import { surveyServices } from "@/lib/survey-services";
import Image from "next/image";
import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

/* ================================================================
   SIX FEATURED SERVICES — homepage preview cards
   ================================================================ */

const FEATURED_SERVICES = [
  {
    id: "dgps-survey",
    name: "DGPS Survey",
    slug: "DGPS Survey",
    image: "/images/about-field-dgps.jpg",
    imageAlt: "DGPS field survey with GNSS receiver on tripod",
    description: "Sub-centimetre positioning for control networks and infrastructure layout.",
  },
  {
    id: "drone-survey",
    name: "Drone / UAV Survey",
    slug: "Drone Survey",
    image: "/images/cta-drone-operation.avif",
    imageAlt: "Professional UAV drone conducting aerial survey",
    description: "High-resolution aerial mapping delivering orthomosaics, DSMs, and point clouds.",
  },
  {
    id: "lidar-survey",
    name: "LiDAR Survey",
    slug: "LiDAR Survey",
    image: "/images/hero-survey-field.avif",
    imageAlt: "LiDAR point cloud scan over infrastructure corridor",
    description: "Dense 3D data capture for detailed terrain modelling at scale.",
  },
  {
    id: "thermal-survey",
    name: "Thermal Survey",
    slug: "Other",
    image: "/images/industry-solar.avif",
    imageAlt: "Thermal imaging drone survey over solar installation",
    description: "Drone-based thermal imaging for fault detection and asset condition assessment.",
  },
  {
    id: "topographic-survey",
    name: "Topographical Survey",
    slug: "Topographical Survey",
    image: "/images/industry-highways.avif",
    imageAlt: "Aerial topographic view of road and terrain",
    description: "Detailed ground surveys with contour mapping for design and planning.",
  },
  {
    id: "gis-mapping",
    name: "GIS Mapping",
    slug: "GIS Mapping",
    image: "/images/industry-smart-cities.avif",
    imageAlt: "GIS spatial data layers on digital mapping platform",
    description: "Spatial data creation, analysis, and thematic map production.",
  },
] as const;

/* ================================================================
   SERVICE PREVIEW CARD
   ================================================================ */

function ServiceCard({
  service,
  delay,
}: {
  service: (typeof FEATURED_SERVICES)[number];
  delay: number;
}) {
  return (
    <Reveal direction="up" delay={delay} className="h-full">
      <Link
        href={surveyServices.some(({ slug }) => slug === service.id) ? `/services/${service.id}` : "/services"}
        className="group flex h-full flex-col rounded-[8px] overflow-hidden border border-[#e8e5e0] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-accent/40 hover:shadow-[0_8px_28px_rgba(26,36,54,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
        aria-label={`${service.name} — view service details`}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden flex-shrink-0">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 400px"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-brand-charcoal/15 to-transparent pointer-events-none" />
          {/* Service name on image */}
          <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5 sm:px-4 sm:py-3">
            <h3
              className="text-[0.84rem] sm:text-[1rem] font-bold text-white leading-snug tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {service.name}
            </h3>
          </div>
        </div>

        {/* Description + link row */}
        <div className="flex-1 px-3 py-3 sm:px-4 sm:py-4 flex items-end justify-between gap-3">
          <p className="text-[0.75rem] sm:text-[0.82rem] leading-[1.48] sm:leading-[1.52] text-brand-slate flex-1">
            {service.description}
          </p>
          <span
            className="hidden sm:flex flex-shrink-0 h-7 w-7 rounded-full bg-brand-charcoal items-center justify-center transition-colors duration-200 group-hover:bg-brand-accent"
            aria-hidden="true"
          >
            <ArrowRight className="h-3.5 w-3.5 text-white" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/* ================================================================
   SERVICES SECTION — homepage preview
   ================================================================ */

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 lg:py-20 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-xl">
            <Reveal direction="up">
              <SectionLabel>Services</SectionLabel>
            </Reveal>
            <Reveal direction="up">
              <h2
                id="services-heading"
                className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-brand-charcoal"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Surveying solutions for
                <br />
                <span className="text-brand-accent">complex infrastructure.</span>
              </h2>
            </Reveal>
          </div>

          {/* Desktop CTA — top-right */}
          <Reveal direction="up" className="hidden sm:flex items-center flex-shrink-0">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-[8px] border border-brand-charcoal/20 bg-brand-warm px-5 py-2.5 text-sm font-semibold text-brand-charcoal transition-colors duration-200 hover:bg-brand-charcoal hover:text-white hover:border-brand-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
            >
              View All Services
              <ArrowRight className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* 3-col desktop / 2-col mobile grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {FEATURED_SERVICES.map((svc, idx) => (
            <ServiceCard key={svc.id} service={svc} delay={0.05 + idx * 0.07} />
          ))}
        </div>

        {/* Mobile CTA — below grid */}
        <Reveal direction="up" className="mt-8 flex justify-center sm:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-[8px] bg-brand-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            View All Services
            <ArrowRight className="h-4 w-4 text-brand-accent" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
