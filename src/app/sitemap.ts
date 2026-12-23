import type { MetadataRoute } from "next";
import { surveyServices } from "@/lib/survey-services";

const BASE_URL = "https://www.panchasheelgeoinfra.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...surveyServices.map(({ slug }) => `/services/${slug}`),
    "/achievements",
    "/our-work",
    "/contact",
  ];

  return paths.map((path) => ({ url: BASE_URL + path }));
}
