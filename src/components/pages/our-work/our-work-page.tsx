import { WorkHero } from "./work-hero";
import { WorkStats } from "./work-stats";
import { FeaturedProjects } from "./featured-projects";
import { ProjectGallery } from "./project-gallery";
import { CapabilitiesStrip } from "./capabilities-strip";
import { WorkCTA } from "./work-cta";

export function OurWorkPageContent() {
  return (
    <>
      <WorkHero />
      <WorkStats />
      <FeaturedProjects />
      <ProjectGallery />
      <CapabilitiesStrip />
      <WorkCTA />
    </>
  );
}
