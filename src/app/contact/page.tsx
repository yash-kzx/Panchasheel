import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactPage } from "@/components/pages/contact/contact-page";

const CANONICAL_URL = "https://www.panchasheelgeoinfra.com";

export const metadata: Metadata = {
  title: "Contact Us | Panchasheel Geo Infra Solutions, Bhopal",
  description:
    "Contact Panchasheel Geo Infra Solutions in Bhopal for Drone, DGPS, LiDAR, Topographic and infrastructure surveying services across India. Discuss your project requirements with our team.",
  alternates: {
    canonical: `${CANONICAL_URL}/contact`,
  },
  openGraph: {
    title: "Contact Us | Panchasheel Geo Infra Solutions, Bhopal",
    description:
      "Contact Panchasheel Geo Infra Solutions in Bhopal for Drone, DGPS, LiDAR, Topographic and infrastructure surveying services across India. Discuss your project requirements with our team.",
    url: `${CANONICAL_URL}/contact`,
    type: "website",
    locale: "en_IN",
    siteName: "Panchasheel Geo Infra Solutions",
    images: [
      {
        url: "/images/navbar-logo.webp",
        width: 1200,
        height: 400,
        alt: "Panchasheel Geo Infra Solutions — Contact Us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Panchasheel Geo Infra Solutions, Bhopal",
    description:
      "Contact Panchasheel Geo Infra Solutions in Bhopal for professional geospatial and infrastructure surveying services across India.",
    images: ["/images/navbar-logo.webp"],
  },
};

export default function ContactRoute() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Suspense fallback={null}>
          <ContactPage />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
