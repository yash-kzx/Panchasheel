import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import { Navbar, Footer } from "@/components/layout";
import { surveyServices, type SurveySlug } from "@/lib/survey-services";

const details = {
  "drone-survey": {
    description: "Request a drone survey in Bhopal or across India for site mapping, stockpile volumes and construction progress. Explore aerial maps and 3D survey outputs.",
    intro: "Measure a stockpile, compare earthworks between visits or plan a road alignment using a detailed aerial map of your site.",
    method: "We combine overlapping drone photographs into a single map with a consistent scale. For progress surveys, mapping the same boundary at each visit lets your team compare changes in the same coordinate system.",
    outputs: [
      "A georeferenced aerial map (orthomosaic) to overlay on your drawings",
      "A 3D point cloud or surface model for existing site levels",
      "Stockpile volumes measured against an agreed base surface",
    ],
    timing: "Flight permissions, weather and the area to cover affect fieldwork. Finer image resolution means more photographs to process and check.",
    brief: "Include the approximate area, the smallest features you need to see and whether you need a single survey or repeat flights.",
  },
  "dgps-survey": {
    description: "Plan a DGPS survey in Bhopal and across Madhya Pradesh for construction control, corridor alignment or ground control points for aerial mapping.",
    intro: "Give design, construction and aerial mapping teams a common set of reference points so their measurements line up on site.",
    method: "We use differential GPS observations to tie field points to a known reference. For a road alignment, for example, crews can use the same control points to set out the route and check later measurements.",
    outputs: [
      "A register of control points with identifiers and coordinates",
      "Point locations and levels tied to the agreed project reference",
      "Ground control coordinates for aligning drone imagery",
    ],
    timing: "The number and spacing of points determine how much travel and observation time is needed. Trees and buildings can obstruct satellite signals and affect where control points can be established.",
    brief: "Include the approximate point count, existing benchmarks, required accuracy and project coordinate system if known.",
  },
  "lidar-survey": {
    description: "Explore LiDAR surveys for transmission lines, roads and terrain mapping in Bhopal and across India. Request point clouds, elevation models and corridor profiles.",
    intro: "Map changes in ground level along a corridor, measure vegetation height or model a site where tree cover obscures the terrain in aerial photos.",
    method: "Laser pulses measure distances to surfaces along the survey route. Where pulses reach the ground through gaps in the canopy, we can separate those returns from vegetation to model the underlying terrain.",
    outputs: [
      "A 3D point cloud classified by features such as ground and vegetation",
      "A digital terrain model for elevation and drainage analysis",
      "Profiles along a road or power line corridor for engineering review",
    ],
    timing: "Corridor length, access and the required point density affect capture time. Separating ground points from dense vegetation and checking individual features adds processing time.",
    brief: "Include the corridor length and width or site area, the terrain conditions and which features you need classified.",
  },
} satisfies Record<SurveySlug, {
  description: string;
  intro: string;
  method: string;
  outputs: string[];
  timing: string;
  brief: string;
}>;

export const dynamicParams = false;

export function generateStaticParams() {
  return surveyServices.map(({ slug }) => ({ slug }));
}

function getSurvey(slug: string) {
  const service = surveyServices.find((item) => item.slug === slug);
  if (!service) notFound();
  return { ...service, ...details[service.slug] };
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { name, slug, description } = getSurvey((await params).slug);
  const title = `${name} in Bhopal`;
  const url = `/services/${slug}`;
  const images = [`/images/services/service-${slug}.webp`];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function SurveyPage({ params }: PageProps<"/services/[slug]">) {
  const survey = getSurvey((await params).slug);
  const quoteUrl = `/contact?service=${encodeURIComponent(survey.name)}`;

  return (
    <>
      <Navbar quoteHref={quoteUrl} />
      <main id="main-content">
        <section className="bg-brand-charcoal text-white pt-32 pb-12 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <Link href="/services" className="text-sm text-brand-accent-light hover:underline">
                ← All surveying services
              </Link>
              <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight">
                {survey.name} <span className="block text-brand-stone">in Bhopal</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed">{survey.intro}</p>
              <Link
                href={quoteUrl}
                className="mt-8 inline-flex items-center gap-3 rounded-lg px-5 py-3 bg-brand-warm text-brand-charcoal font-semibold hover:bg-brand-accent-light"
              >
                Request a quote <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={`/images/services/service-${survey.slug}.webp`}
                alt={`Illustration of ${survey.name} equipment in the field`}
                fill
                preload
                sizes="(min-width: 1280px) 588px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14 lg:py-20 grid gap-10 lg:gap-16 lg:grid-cols-2 text-brand-slate leading-7">
          <div>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">How the survey works</h2>
            <p>{survey.method}</p>
            <h2 className="text-2xl font-bold text-brand-charcoal mt-10 mb-4">What affects turnaround?</h2>
            <p>{survey.timing}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">What you can request</h2>
            <ul className="divide-y divide-brand-charcoal/15 border-y border-brand-charcoal/15">
              {survey.outputs.map((output) => (
                <li key={output} className="py-4">{output}</li>
              ))}
            </ul>
          </div>
        </div>
        <section className="bg-brand-warm">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14 lg:flex items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-brand-charcoal">Get a project estimate</h2>
              <p className="mt-4 text-brand-slate leading-7">
                Our team in Bhopal, Madhya Pradesh, serves projects across India.
                Share your site location, required outputs and deadline in the enquiry form. {survey.brief}
              </p>
            </div>
            <Link
              href={quoteUrl}
              className="inline-flex mt-6 lg:mt-0 rounded-lg bg-brand-charcoal hover:bg-brand-steel text-white px-5 py-3 font-semibold"
            >
              Enquire about {survey.name}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
