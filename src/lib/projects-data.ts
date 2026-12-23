/**
 * Our Work — Project Portfolio Data
 *
 * Content integrity rules:
 *  – Only verified project information is listed.
 *  – Entries marked  placeholder: true  are structural stubs awaiting real
 *    project details from the company. They render with a "details pending"
 *    state rather than fabricating project credentials.
 *  – Do NOT add client names, project values, or completion dates unless the
 *    company has provided the confirmed data.
 *  – Images should reference files in /public/images/projects/ once assets
 *    are provided. Existing site images are reused for structure demonstration.
 */

import type { SurveySlug } from "./survey-services";

export type ProjectCategory =
  | "Industrial & Infrastructure"
  | "Mining & Mineral Surveys"
  | "Road & Railway Surveys"
  | "DGPS & Topographic Surveys"
  | "Drone & UAV Mapping"
  | "GIS & Geospatial Mapping"
  | "Transmission Line Surveys"
  | "Solar & Renewable Energy";

export interface ProjectEntry {
  id: string;
  title: string;
  category: ProjectCategory;
  relatedServices?: SurveySlug[];
  client?: string;           // Only when confirmed
  location?: string;         // Only when confirmed
  year?: number;             // Only when confirmed
  description: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;        // Appears in the primary 3-col grid
  placeholder?: boolean;     // Awaiting real details — renders with notice
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  span?: "normal" | "wide" | "tall"; // Controls masonry layout sizing
}

/* ================================================================
   FEATURED PROJECTS
   These appear in the 3-column "Selected Projects" grid.
   Replace placeholder:true entries once actual project details
   are confirmed and project images are placed in
   /public/images/projects/
   ================================================================ */

export const FEATURED_PROJECTS: ProjectEntry[] = [
  {
    id: "proj-highway-survey",
    relatedServices: ["lidar-survey"],
    title: "Highway Corridor Mapping",
    category: "Road & Railway Surveys",
    description:
      "Comprehensive topographic and alignment surveys for a major highway corridor project. Deliverables included DEM, longitudinal profiles, cross-sections, and georeferenced CAD drawings for engineering design.",
    imageUrl: "/images/industry-highways.avif",
    imageAlt: "Aerial view of a national highway corridor under survey",
    featured: true,
    placeholder: true,
  },
  {
    id: "proj-mining-vol",
    relatedServices: ["drone-survey"],
    title: "Open-Cast Mining Volume Survey",
    category: "Mining & Mineral Surveys",
    description:
      "Drone-based volumetric analysis and terrain modelling for an open-cast mining operation. High-density point cloud data processed to deliver accurate stockpile calculations and pit progress monitoring.",
    imageUrl: "/images/industry-mining.avif",
    imageAlt: "Aerial photograph of an open-cast mining site during survey operations",
    featured: true,
    placeholder: true,
  },
  {
    id: "proj-railway-corridor",
    relatedServices: ["dgps-survey"],
    title: "Railway Corridor Alignment Survey",
    category: "Road & Railway Surveys",
    description:
      "Track alignment, cross-section and corridor surveys for a railway infrastructure project. Combined DGPS and Total Station techniques to produce engineering-grade outputs for design and construction planning.",
    imageUrl: "/images/industry-railways.avif",
    imageAlt: "Aerial view of railway tracks with survey corridor mapped",
    featured: true,
    placeholder: true,
  },
  {
    id: "proj-solar-survey",
    title: "Solar Farm Site Survey & Thermal Inspection",
    category: "Solar & Renewable Energy",
    description:
      "Detailed topographic survey and drone-based thermal imaging for a large-scale solar power installation. Survey outputs supported panel layout planning and post-installation thermal fault detection.",
    imageUrl: "/images/industry-solar.avif",
    imageAlt: "Aerial survey of a solar power plant with panel arrays visible",
    featured: true,
    placeholder: true,
  },
  {
    id: "proj-transmission-line",
    relatedServices: ["drone-survey", "dgps-survey", "lidar-survey"],
    title: "Power Transmission Line Survey",
    category: "Transmission Line Surveys",
    description:
      "End-to-end transmission corridor survey including route profiling, tower spotting, and right-of-way mapping. Drone photogrammetry and DGPS combined to deliver accurate spatial data across a challenging terrain.",
    imageUrl: "/images/industry-transmission-lines.avif",
    imageAlt: "Power transmission towers in a surveyed landscape corridor",
    featured: true,
    placeholder: true,
  },
  {
    id: "proj-infrastructure-gis",
    title: "Infrastructure Asset GIS Mapping",
    category: "GIS & Geospatial Mapping",
    description:
      "Large-area GIS mapping and spatial data processing for infrastructure asset management. Includes feature extraction, thematic mapping, and delivery of geospatial data in client-specified formats.",
    imageUrl: "/images/industry-government-infrastructure.avif",
    imageAlt: "Aerial view of infrastructure assets mapped for GIS analysis",
    featured: true,
    placeholder: true,
  },
];

/* ================================================================
   ALL PROJECTS (extended list beyond the featured 6)
   Add more entries here as project documentation becomes available.
   ================================================================ */
export const ALL_PROJECTS: ProjectEntry[] = [
  ...FEATURED_PROJECTS,
  {
    id: "proj-water-survey",
    title: "Water Resources & Irrigation Survey",
    category: "DGPS & Topographic Surveys",
    description:
      "Topographic surveys and contour mapping for irrigation and water resource planning projects. Accurate terrain models delivered to support hydraulic engineering design.",
    imageUrl: "/images/industry-water-resources.avif",
    imageAlt: "Water reservoir and surrounding terrain mapped for survey",
    featured: false,
    placeholder: true,
  },
  {
    id: "proj-construction-dgps",
    relatedServices: ["dgps-survey"],
    title: "Construction Site DGPS Control Survey",
    category: "DGPS & Topographic Surveys",
    description:
      "High-accuracy DGPS control network establishment for a large construction project. Control points used for setting-out, monitoring, and regular survey verification during construction.",
    imageUrl: "/images/industry-construction.avif",
    imageAlt: "Construction survey team with DGPS equipment on site",
    featured: false,
    placeholder: true,
  },
];

/* ================================================================
   FIELDWORK GALLERY
   Showcases field operations, survey teams, and site photography.
   Add actual field photographs to /public/images/gallery/ and
   update entries here.
   ================================================================ */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "gal-01",
    src: "/images/about-survey-equipment.avif",
    alt: "Professional surveying equipment set up at an infrastructure project site",
    caption: "DGPS field setup — precision control survey",
    span: "tall",
  },
  {
    id: "gal-02",
    src: "/images/cta-drone-operation.avif",
    alt: "Drone survey operation in progress on a large infrastructure site",
    caption: "UAV survey operations — large area mapping",
    span: "wide",
  },
  {
    id: "gal-03",
    src: "/images/industry-mining.avif",
    alt: "Aerial view of mining survey operations",
    caption: "Open-cast mining volumetric survey",
    span: "normal",
  },
  {
    id: "gal-04",
    src: "/images/industry-highways.avif",
    alt: "Highway corridor aerial survey",
    caption: "Highway alignment corridor mapping",
    span: "normal",
  },
  {
    id: "gal-05",
    src: "/images/signature-lidar.avif",
    alt: "LiDAR point cloud visualisation of a highway corridor terrain survey",
    caption: "LiDAR corridor survey — terrain modelling",
    span: "wide",
  },
  {
    id: "gal-06",
    src: "/images/services-survey-technologies.jpg",
    alt: "Survey drone in flight over terrain with GNSS equipment",
    caption: "Drone survey operations in the field",
    span: "normal",
  },
  {
    id: "gal-07",
    src: "/images/industry-railways.avif",
    alt: "Railway corridor survey — track alignment mapping",
    caption: "Railway track alignment survey",
    span: "normal",
  },
  {
    id: "gal-08",
    src: "/images/industry-solar.avif",
    alt: "Aerial survey of a solar power installation",
    caption: "Solar farm site survey — renewable energy",
    span: "normal",
  },
];

/* ================================================================
   CAPABILITIES for the strip section
   ================================================================ */
export const CAPABILITIES = [
  {
    id: "cap-dgps",
    name: "DGPS & GNSS Surveying",
    description: "Sub-centimetre positioning for control networks and boundary surveys.",
  },
  {
    id: "cap-drone",
    name: "Drone / UAV Mapping",
    description: "High-resolution aerial photogrammetry and volumetric analysis.",
  },
  {
    id: "cap-lidar",
    name: "LiDAR Surveying",
    description: "Dense 3D point cloud capture for terrain and corridor modelling.",
  },
  {
    id: "cap-topo",
    name: "Topographic Surveying",
    description: "Detailed ground surveys recording elevation, contours and features.",
  },
  {
    id: "cap-mining",
    name: "Mining Surveying",
    description: "Pit surveys, volumetric estimation, and lease boundary mapping.",
  },
  {
    id: "cap-gis",
    name: "GIS Mapping",
    description: "Spatial data processing, thematic mapping, and geospatial analysis.",
  },
] as const;
