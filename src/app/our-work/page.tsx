import type { Metadata } from "next";
import { Navbar, Footer } from "@/components/layout";
import { OurWorkPageContent } from "@/components/pages/our-work/our-work-page";

const PAGE_URL = "https://www.panchasheelgeoinfra.com/our-work";

export const metadata: Metadata = {
  title: "Our Work | Surveying & Geospatial Projects",
  description:
    "Explore Panchasheel Geo Infra Solutions' project experience in infrastructure, mining, DGPS, topographic surveying, drone mapping and geospatial engineering across India. 150+ projects executed PAN India.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title:
      "Our Work | Surveying & Geospatial Projects — Panchasheel Geo Infra Solutions",
    description:
      "Explore our project portfolio across infrastructure, mining, roads, railways, solar energy and geospatial engineering. Drone survey, DGPS, LiDAR and GIS mapping across India.",
    url: PAGE_URL,
    type: "website",
  },
};

const ourWorkSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Our Work — Panchasheel Geo Infra Solutions",
  url: PAGE_URL,
  description:
    "Project portfolio of Panchasheel Geo Infra Solutions — geospatial and infrastructure surveying projects across India.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.panchasheelgeoinfra.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Our Work",
        item: PAGE_URL,
      },
    ],
  },
};

export default function OurWorkPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <OurWorkPageContent />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ourWorkSchema) }}
      />
    </>
  );
}
