"use client";

import { useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

/* ================================================================
   SERVICE DATA
   serviceOption must exactly match SERVICE_OPTIONS in enquiry-schema.ts
   ================================================================ */

interface ServiceItem {
  id: string;
  index: string;
  name: string;
  serviceOption: string;
  iconKey: string;
  image: string;
  imageAlt: string;
  description: string;
  applications: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: "dgps-survey",
    index: "01",
    name: "DGPS Survey",
    serviceOption: "DGPS Survey",
    iconKey: "satellite",
    image: "/images/services/service-dgps-survey.webp",
    imageAlt:
      "Illustrative scene of a surveyor operating a GNSS rover pole beside a tripod-mounted DGPS base station across a cleared infrastructure corridor",
    description:
      "Sub-centimetre differential GPS positioning for geodetic control networks, infrastructure layout, and precise boundary demarcation across all terrain types.",
    applications: [
      "Geodetic control network establishment",
      "Infrastructure corridor layout",
      "Boundary and cadastral demarcation",
      "Ground control points for aerial surveys",
    ],
  },
  {
    id: "drone-survey",
    index: "02",
    name: "Drone / UAV Survey",
    serviceOption: "Drone Survey",
    iconKey: "drone",
    image: "/images/services/service-drone-survey.webp",
    imageAlt:
      "Illustrative scene of an enterprise multi-rotor mapping UAV flying over earthworks while a pilot monitors telemetry on a ground control station",
    description:
      "High-resolution photogrammetric aerial surveys delivering orthomosaics, DSMs, DTMs, and point clouds for rapid, accurate mapping of large and inaccessible areas.",
    applications: [
      "Orthomosaic and 3D model generation",
      "Volumetric stockpile calculations",
      "Progress monitoring and site documentation",
      "Corridor and corridor mapping",
    ],
  },
  {
    id: "lidar-survey",
    index: "03",
    name: "LiDAR Survey",
    serviceOption: "LiDAR Survey",
    iconKey: "lidar",
    image: "/images/services/service-lidar-survey.webp",
    imageAlt:
      "Illustrative scene of a tripod-mounted terrestrial 3D laser scanner capturing spatial data beside a concrete viaduct construction site",
    description:
      "Airborne and mobile LiDAR for dense 3D point cloud acquisition, enabling detailed terrain modelling, feature extraction, and corridor analysis at scale.",
    applications: [
      "High-density terrain and elevation modelling",
      "Vegetation and canopy analysis",
      "Power line and corridor profiling",
      "Urban 3D modelling and change detection",
    ],
  },
  {
    id: "topographic-survey",
    index: "04",
    name: "Topographical Survey",
    serviceOption: "Topographical Survey",
    iconKey: "topo",
    image: "/images/services/service-topographical-survey.webp",
    imageAlt:
      "Illustrative scene of survey engineers collecting elevation data with a Total Station and prism pole across undulating open terrain",
    description:
      "Detailed ground and aerial surveys mapping natural and man-made features with accurate contour generation for design, planning, and engineering purposes.",
    applications: [
      "Contour mapping and terrain modelling",
      "Natural and built feature capture",
      "Pre-design feasibility surveys",
      "Floodplain and drainage analysis",
    ],
  },
  {
    id: "transmission-line-survey",
    index: "05",
    name: "Transmission Line Survey",
    serviceOption: "Transmission Line Survey",
    iconKey: "transmission",
    image: "/images/services/service-transmission-line-survey.webp",
    imageAlt:
      "Illustrative scene of a survey engineer operating a GNSS rover in front of high-voltage transmission towers extending across rural terrain",
    description:
      "End-to-end route surveying, tower location, sag-tension profiling, and corridor mapping for high-voltage transmission and distribution line projects.",
    applications: [
      "Tower location and foundation layout",
      "Route alignment and corridor mapping",
      "Sag-tension and clearance analysis",
      "Right-of-way demarcation",
    ],
  },
  {
    id: "gis-mapping",
    index: "06",
    name: "GIS Mapping",
    serviceOption: "GIS Mapping",
    iconKey: "gis",
    image: "/images/services/service-gis-mapping.webp",
    imageAlt:
      "Illustrative scene of a geospatial analyst reviewing satellite imagery, road networks, and cadastral parcel layers on dual workstation displays",
    description:
      "Comprehensive spatial data creation, attribute database integration, and thematic map production for asset management, planning, and infrastructure decision-making.",
    applications: [
      "Thematic and cadastral map production",
      "Asset inventory and attribute database",
      "Spatial analysis and overlay mapping",
      "Web GIS layer preparation",
    ],
  },
  {
    id: "railway-survey",
    index: "07",
    name: "Railway Survey",
    serviceOption: "Railway Survey",
    iconKey: "railway",
    image: "/images/services/service-railway-survey.webp",
    imageAlt:
      "Illustrative scene of survey engineers taking alignment measurements on a gravel maintenance path safely clear of broad-gauge railway tracks",
    description:
      "High-precision alignment surveys, cross-section profiling, and track geometry assessments for new railway corridors, rehabilitation, and gauge-conversion projects.",
    applications: [
      "Alignment and corridor profiling",
      "Cross-section and earthwork estimation",
      "Station and yard layout surveys",
      "Track geometry and clearance assessment",
    ],
  },
  {
    id: "highway-survey",
    index: "08",
    name: "Highway Survey",
    serviceOption: "Highway Survey",
    iconKey: "highway",
    image: "/images/services/service-highway-survey.webp",
    imageAlt:
      "Illustrative scene of highway surveyors operating a Total Station and GNSS rover beside a multi-lane expressway construction corridor",
    description:
      "Detailed corridor surveys for highways, expressways, and road upgradation projects — covering alignment, cross-sections, ROW demarcation, and quantity estimation.",
    applications: [
      "Horizontal and vertical alignment design support",
      "Cross-section and earthwork volume calculation",
      "Right-of-way boundary demarcation",
      "Intersection and interchange surveys",
    ],
  },
  {
    id: "mining-survey",
    index: "09",
    name: "Mining Survey",
    serviceOption: "Mining Survey",
    iconKey: "mining",
    image: "/images/services/service-mining-survey.webp",
    imageAlt:
      "Illustrative scene of a survey crew operating a Total Station and mapping UAV from a stable observation berm overlooking a terraced open-pit mine",
    description:
      "Terrain surveys, volumetric calculations, and monitoring for open-cast and underground mining projects supporting resource management and regulatory compliance.",
    applications: [
      "Volumetric stockpile and pit calculations",
      "Mining lease boundary demarcation",
      "Subsidence and deformation monitoring",
      "Haul road and infrastructure layout",
    ],
  },
  {
    id: "solar-power-survey",
    index: "10",
    name: "Solar Power Survey",
    serviceOption: "Solar Power Survey",
    iconKey: "solar",
    image: "/images/services/service-solar-power-survey.webp",
    imageAlt:
      "Illustrative scene of a surveyor operating GNSS equipment on an elevated pad overlooking rows of utility-scale solar photovoltaic panels",
    description:
      "Site feasibility surveys, slope and shadow analysis, and layout planning for utility-scale solar parks and distributed renewable energy installations.",
    applications: [
      "Slope, aspect, and shadow analysis",
      "Panel layout and row-spacing optimisation",
      "Substation and cable route mapping",
      "Earthwork volume estimation for grading",
    ],
  },
  {
    id: "irrigation-river-survey",
    index: "11",
    name: "Irrigation & River Survey",
    serviceOption: "Irrigation & River Survey",
    iconKey: "contour",
    image: "/images/services/service-irrigation-river-survey.webp",
    imageAlt:
      "Illustrative scene of a surveyor operating GNSS rover and tripod base station along a concrete-lined irrigation canal embankment",
    description:
      "Hydrographic and topographic surveys for canal design, river basin mapping, dam site investigations, and water-resource planning for irrigation projects.",
    applications: [
      "Canal alignment and cross-section survey",
      "River bathymetric and bank profiling",
      "Dam site and reservoir mapping",
      "Catchment area and drainage analysis",
    ],
  },
  {
    id: "land-acquisition",
    index: "12",
    name: "Private Land Acquisition",
    serviceOption: "Private Land Acquisition",
    iconKey: "land",
    image: "/images/industries-infrastructure.avif",
    imageAlt: "Cadastral boundary survey for land acquisition",
    description:
      "Cadastral and boundary surveys, documentation, and GIS database creation supporting land acquisition, compensation assessment, and legal compliance.",
    applications: [
      "Boundary demarcation and parcel mapping",
      "Acquisition corridor strip mapping",
      "Land-use classification surveys",
      "GIS database for revenue records",
    ],
  },
  {
    id: "utility-mapping",
    index: "13",
    name: "Utility Mapping",
    serviceOption: "Utility Mapping",
    iconKey: "gis",
    image: "/images/industry-smart-cities.avif",
    imageAlt: "Utility infrastructure mapping for urban area",
    description:
      "Above-ground and underground utility detection, mapping, and GIS layer creation for water, power, telecom, and gas networks across urban and rural corridors.",
    applications: [
      "Underground utility detection and mapping",
      "Asset attribute and condition recording",
      "Conflict detection for new infrastructure",
      "Utility GIS database and reporting",
    ],
  },
  {
    id: "construction-survey",
    index: "14",
    name: "Construction Survey",
    serviceOption: "Construction Survey",
    iconKey: "totalstation",
    image: "/images/industry-construction.avif",
    imageAlt: "Construction site survey with total station instrument",
    description:
      "Precise as-built, setting-out, and progress monitoring surveys for civil construction projects — ensuring structures are built accurately to design specifications.",
    applications: [
      "Setting-out and layout surveying",
      "As-built and completion surveys",
      "Progress monitoring and quantity verification",
      "Structural deformation and settlement monitoring",
    ],
  },
  {
    id: "thermal-survey",
    index: "15",
    name: "Thermal Survey",
    serviceOption: "Other",
    iconKey: "thermal",
    image: "/images/industry-solar.avif",
    imageAlt: "Thermal imaging drone survey over solar panels and infrastructure",
    description:
      "Drone-based thermal imaging for infrastructure inspection, solar panel diagnostics, electrical fault detection, and asset condition assessment using high-resolution thermal cameras.",
    applications: [
      "Solar panel hotspot and fault detection",
      "Electrical infrastructure thermal inspection",
      "Building envelope heat-loss analysis",
      "Industrial equipment condition monitoring",
    ],
  },
];

/* ================================================================
   INLINE SVG ICONS
   ================================================================ */

function ServiceIcon({
  iconKey,
  className = "",
}: {
  iconKey: string;
  className?: string;
}) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    className,
  };

  switch (iconKey) {
    case "drone":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2" />
          <path d="M5 5l3 3M19 5l-3 3M5 19l3-3M19 19l-3-3" />
          <circle cx="5" cy="5" r="1.5" />
          <circle cx="19" cy="5" r="1.5" />
          <circle cx="5" cy="19" r="1.5" />
          <circle cx="19" cy="19" r="1.5" />
        </svg>
      );
    case "satellite":
      return (
        <svg {...props}>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "lidar":
      return (
        <svg {...props}>
          <path d="M12 2l10 18H2L12 2z" />
          <path d="M12 8v4M10 16h4" />
        </svg>
      );
    case "totalstation":
      return (
        <svg {...props}>
          <path d="M12 2v6M8 22h8M10 22v-4h4v4" />
          <circle cx="12" cy="11" r="3" />
          <path d="M6 11h2M16 11h2" />
        </svg>
      );
    case "thermal":
      return (
        <svg {...props}>
          <path d="M12 2a5 5 0 015 5c0 2.76-5 9-5 9S7 9.76 7 7a5 5 0 015-5z" />
          <circle cx="12" cy="7" r="1.5" />
          <path d="M8 19h8M9 22h6" />
        </svg>
      );
    case "topo":
      return (
        <svg {...props}>
          <path d="M3 20Q8 10 12 14T21 4" />
          <path d="M3 16Q8 6 12 10T21 2" strokeDasharray="3 3" />
          <circle cx="4" cy="18" r="1" />
        </svg>
      );
    case "gis":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="1" />
          <path d="M2 8h20M2 14h20M8 2v20M14 2v20" />
        </svg>
      );
    case "contour":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="14" rx="9" ry="5" />
          <ellipse cx="12" cy="12" rx="6" ry="3.5" />
          <ellipse cx="12" cy="10" rx="3" ry="2" />
        </svg>
      );
    case "solar":
      return (
        <svg {...props}>
          <rect x="3" y="10" width="18" height="10" rx="1" />
          <path d="M7 10v10M11 10v10M15 10v10M3 15h18" />
          <circle cx="12" cy="4" r="2" />
          <path d="M12 6v4" />
        </svg>
      );
    case "highway":
      return (
        <svg {...props}>
          <path d="M4 20L8 4h8l4 16" />
          <path d="M12 6v12" strokeDasharray="2 2" />
          <path d="M6.5 14h11" />
        </svg>
      );
    case "railway":
      return (
        <svg {...props}>
          <path d="M6 4v16M18 4v16" />
          <path d="M6 8h12M6 12h12M6 16h12" />
          <circle cx="6" cy="21" r="1" />
          <circle cx="18" cy="21" r="1" />
        </svg>
      );
    case "mining":
      return (
        <svg {...props}>
          <path d="M2 20L12 4l10 16H2z" />
          <path d="M7 14h10M9 17h6" />
        </svg>
      );
    case "transmission":
      return (
        <svg {...props}>
          <path d="M12 2v20M8 6l4-4 4 4M6 10h12M7 14h10" />
          <path d="M9 22h6" />
        </svg>
      );
    case "land":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M3 12h18M12 3v18" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="16" cy="16" r="1.5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l2 2" />
        </svg>
      );
  }
}

/* ================================================================
   DESKTOP SPLIT-PANEL EXPLORER
   ================================================================ */

function DesktopExplorer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SERVICES[activeIdx];

  return (
    <div className="hidden lg:grid grid-cols-[35%_65%] gap-6 items-start">
      {/* ── Left nav panel ───────────────────────────────────── */}
      <nav aria-label="Service navigation" className="flex flex-col">
        {SERVICES.map((svc, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={svc.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-current={isActive ? "true" : undefined}
              className={`group relative flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-1 ${
                idx < SERVICES.length - 1
                  ? "border-b border-[#e8e5e0]"
                  : ""
              } ${
                isActive
                  ? "bg-brand-charcoal rounded-[6px]"
                  : "bg-white hover:bg-brand-warm"
              }`}
            >
              {/* Gold left accent for active */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-[60%] w-[3px] rounded-r-full bg-brand-accent"
                  aria-hidden="true"
                />
              )}

              {/* Index */}
              <span
                className={`font-mono text-[0.6rem] font-bold tracking-[0.15em] flex-shrink-0 w-5 ${
                  isActive ? "text-brand-accent" : "text-brand-concrete"
                }`}
              >
                {svc.index}
              </span>

              {/* Icon */}
              <span
                className={`flex-shrink-0 ${
                  isActive ? "text-brand-accent" : "text-brand-slate"
                }`}
              >
                <ServiceIcon iconKey={svc.iconKey} />
              </span>

              {/* Name */}
              <span
                className={`flex-1 text-[0.85rem] font-semibold leading-snug ${
                  isActive ? "text-white" : "text-brand-charcoal"
                }`}
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {svc.name}
              </span>

              {/* Chevron */}
              <ChevronRight
                className={`flex-shrink-0 h-3.5 w-3.5 transition-colors ${
                  isActive
                    ? "text-brand-accent"
                    : "text-brand-concrete opacity-0 group-hover:opacity-100"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </nav>

      {/* ── Right detail panel ──────────────────────────────── */}
      <div className="sticky top-28">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="bg-white border border-[#e8e5e0] rounded-[12px] overflow-hidden"
            style={{ boxShadow: "0 4px 24px rgba(26,36,54,0.08), 0 1px 4px rgba(26,36,54,0.04)" }}
          >
            {/* Service image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-charcoal/5">
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 62vw, 780px"
                priority={activeIdx === 0}
              />
              {/* Subtle bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/30 via-transparent to-transparent pointer-events-none" />
              {/* Index badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className="text-[0.6rem] font-mono font-bold tracking-[0.2em] text-brand-accent bg-brand-charcoal/80 px-2 py-1 rounded-[4px]"
                  aria-hidden="true"
                >
                  {active.index}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Heading */}
              <h2
                className="text-[1.5rem] lg:text-[1.75rem] font-bold text-brand-charcoal leading-tight tracking-tight mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {active.name}
              </h2>

              {/* Description */}
              <p className="text-[0.95rem] leading-[1.65] text-brand-slate mb-6">
                {active.description}
              </p>

              {/* Applications */}
              <div className="mb-7">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-brand-concrete mb-3">
                  Key Applications
                </p>
                <ul className="space-y-2">
                  {active.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <span
                        className="mt-[5px] flex-shrink-0 h-[6px] w-[6px] rounded-full bg-brand-accent"
                        aria-hidden="true"
                      />
                      <span className="text-[0.88rem] text-brand-charcoal leading-snug">
                        {app}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href={`/contact?service=${encodeURIComponent(active.serviceOption)}`}
                className="inline-flex items-center gap-2 rounded-[8px] bg-brand-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
              >
                Enquire About This Service
                <ArrowRight className="h-4 w-4 text-brand-accent" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ================================================================
   MOBILE ACCORDION EXPLORER
   ================================================================ */

function MobileAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const uid = useId();

  return (
    <div className="lg:hidden flex flex-col divide-y divide-[#e8e5e0] border border-[#e8e5e0] rounded-[10px] overflow-hidden">
      {SERVICES.map((svc, idx) => {
        const isOpen = openIdx === idx;
        const headingId = `${uid}-acc-h-${idx}`;
        const panelId = `${uid}-acc-p-${idx}`;

        return (
          <div key={svc.id} className="bg-white">
            {/* Accordion trigger */}
            <button
              type="button"
              id={headingId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className={`flex w-full items-center gap-3 px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent ${
                isOpen ? "bg-brand-charcoal" : "hover:bg-brand-warm"
              }`}
            >
              {/* Index */}
              <span
                className={`font-mono text-[0.6rem] font-bold tracking-[0.15em] flex-shrink-0 ${
                  isOpen ? "text-brand-accent" : "text-brand-concrete"
                }`}
              >
                {svc.index}
              </span>

              {/* Icon */}
              <span className={`flex-shrink-0 ${isOpen ? "text-brand-accent" : "text-brand-slate"}`}>
                <ServiceIcon iconKey={svc.iconKey} />
              </span>

              {/* Name */}
              <span
                className={`flex-1 text-[0.88rem] font-semibold leading-snug ${
                  isOpen ? "text-white" : "text-brand-charcoal"
                }`}
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {svc.name}
              </span>

              {/* Toggle icon */}
              <ChevronDown
                className={`flex-shrink-0 h-4 w-4 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-brand-accent" : "text-brand-concrete"
                }`}
                aria-hidden="true"
              />
            </button>

            {/* Accordion panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={headingId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-4 pb-5 pt-4">
                    {/* Image */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-brand-charcoal/5 mb-4">
                      <Image
                        src={svc.image}
                        alt={svc.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 90vw, (max-width: 1023px) 92vw, 768px"
                      />
                    </div>

                    {/* Description */}
                    <p className="text-[0.88rem] leading-[1.65] text-brand-slate mb-4">
                      {svc.description}
                    </p>

                    {/* Applications */}
                    <div className="mb-5">
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-brand-concrete mb-2">
                        Key Applications
                      </p>
                      <ul className="space-y-1.5">
                        {svc.applications.map((app) => (
                          <li key={app} className="flex items-start gap-2">
                            <span
                              className="mt-[5px] flex-shrink-0 h-[5px] w-[5px] rounded-full bg-brand-accent"
                              aria-hidden="true"
                            />
                            <span className="text-[0.84rem] text-brand-charcoal leading-snug">
                              {app}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/contact?service=${encodeURIComponent(svc.serviceOption)}`}
                      className="inline-flex items-center gap-2 rounded-[8px] bg-brand-charcoal px-5 py-2.5 text-[0.84rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-steel"
                    >
                      Enquire About This Service
                      <ArrowRight className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ================================================================
   SERVICES PAGE CONTENT — main export
   ================================================================ */

export function ServicesPageContent() {
  return (
    <div className="bg-brand-warm">
      {/* ── HERO HEADER ──────────────────────────────────────── */}
      <section
        className="relative pt-36 lg:pt-44 pb-14 lg:pb-16 overflow-hidden"
        aria-labelledby="services-page-heading"
      >
        {/* Faint topographic SVG background */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <svg
            className="absolute w-full h-full"
            viewBox="0 0 1440 600"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M-100 180 Q200 140 450 160 Q700 180 950 150 Q1200 120 1540 140"
              stroke="#1a2436"
              strokeWidth="0.5"
              opacity="0.025"
            />
            <path
              d="M-100 220 Q250 185 500 205 Q750 225 1000 195 Q1250 165 1540 185"
              stroke="#1a2436"
              strokeWidth="0.4"
              opacity="0.018"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left — Heading */}
            <div className="lg:col-span-7">
              <Reveal direction="up">
                <SectionLabel>Surveying Services</SectionLabel>
              </Reveal>

              <Reveal direction="up">
                <h1
                  id="services-page-heading"
                  className="mt-4 text-[2.25rem] sm:text-[2.75rem] lg:text-[3.25rem] font-bold leading-[1.06] tracking-tight text-brand-charcoal"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Surveying solutions for
                  <br />
                  <span className="text-brand-accent">
                    complex infrastructure.
                  </span>
                </h1>
              </Reveal>
            </div>

            {/* Right — Supporting copy */}
            <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end">
              <Reveal direction="up">
                <p className="text-[0.95rem] lg:text-[1rem] leading-[1.65] text-brand-slate">
                  We provide end-to-end surveying and geospatial solutions using
                  advanced technologies and field expertise, supporting
                  infrastructure, energy, industrial and development projects
                  across India.
                </p>
              </Reveal>

              <Reveal direction="up">
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-brand-charcoal/10" />
                  <div className="flex gap-3 text-[0.6rem] font-mono uppercase tracking-[0.2em] text-brand-concrete">
                    <span>Survey</span>
                    <span className="text-brand-accent">·</span>
                    <span>Map</span>
                    <span className="text-brand-accent">·</span>
                    <span>Analyse</span>
                    <span className="text-brand-accent">·</span>
                    <span>Deliver</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE EXPLORER ─────────────────────────────────── */}
      <section
        className="relative pb-20 lg:pb-28"
        aria-label="Interactive service explorer"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal direction="up">
            <DesktopExplorer />
            <MobileAccordion />
            <p className="mt-4 text-right text-[0.7rem] text-brand-concrete/80">
              Visuals are illustrative representations of standard surveying equipment and field methodologies.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── BOTTOM TERRAIN TREATMENT ─────────────────────────── */}
      <section
        className="relative py-16 lg:py-20 overflow-hidden"
        aria-label="From the ground to a stronger tomorrow"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <svg
            className="absolute w-full h-full"
            viewBox="0 0 1440 300"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 180 L80 174 L160 176 L260 166 L360 162 L440 158 L540 164 L640 156 L720 152 L820 148 L900 152 L1000 146 L1080 142 L1160 148 L1260 154 L1340 158 L1440 155"
              stroke="#1a2436"
              strokeWidth="0.6"
              opacity="0.04"
            />
            <path
              d="M0 200 L80 196 L160 198 L260 190 L360 186 L440 182 L540 188 L640 180 L720 176 L820 172 L900 176 L1000 170 L1080 166 L1160 172 L1260 178 L1340 182 L1440 179"
              stroke="#1a2436"
              strokeWidth="0.5"
              opacity="0.03"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal direction="up">
            <div className="flex items-center gap-6">
              <div className="h-px flex-1 bg-brand-charcoal/8" />
              <p
                className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-brand-concrete/70 whitespace-nowrap"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                From the ground to a stronger tomorrow
              </p>
              <div className="h-px flex-1 bg-brand-charcoal/8" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
