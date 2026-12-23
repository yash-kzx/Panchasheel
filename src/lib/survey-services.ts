import type { ServiceOption } from "./enquiry-schema";

export const surveyServices = [
  { slug: "dgps-survey", name: "DGPS Survey" },
  { slug: "drone-survey", name: "Drone Survey" },
  { slug: "lidar-survey", name: "LiDAR Survey" },
] as const satisfies readonly { slug: string; name: ServiceOption }[];

export type SurveySlug = (typeof surveyServices)[number]["slug"];
