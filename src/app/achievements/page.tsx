import type { Metadata } from "next";
import { Navbar, Footer } from "@/components/layout";
import { AchievementsPageContent } from "@/components/pages/achievements/achievements-page";

const PAGE_URL = "https://www.panchasheelgeoinfra.com/achievements";

export const metadata: Metadata = {
  title: "Achievements & Certifications — Credentials & Compliance",
  description:
    "Panchasheel Geo Infra Solutions' verified registrations, government compliances, project milestones, and professional credentials. MSME registered. PAN India geospatial surveying operations across 150+ projects.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title:
      "Achievements & Certifications — Panchasheel Geo Infra Solutions",
    description:
      "Verified registrations, government compliances, project milestones, and professional credentials for Panchasheel Geo Infra Solutions — Bhopal's trusted geospatial survey company.",
    url: PAGE_URL,
    type: "website",
  },
};

const achievementsSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Achievements & Certifications — Panchasheel Geo Infra Solutions",
  url: PAGE_URL,
  description:
    "Verified registrations, compliance credentials, project milestones, and professional certifications of Panchasheel Geo Infra Solutions.",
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
        name: "Achievements & Certifications",
        item: PAGE_URL,
      },
    ],
  },
};

export default function AchievementsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <AchievementsPageContent />
      </main>
      <Footer />
      {/* Achievements JSON-LD — server-side rendered for crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(achievementsSchema) }}
      />
    </>
  );
}
