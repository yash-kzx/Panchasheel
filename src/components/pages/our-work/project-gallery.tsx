"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ProjectLightbox, GalleryItem } from "./project-lightbox";
import { GALLERY_IMAGES } from "@/lib/projects-data";

export function ProjectGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 bg-brand-charcoal overflow-hidden"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <Reveal direction="up">
            <SectionLabel>Beyond the Projects</SectionLabel>
          </Reveal>
          <Reveal direction="up">
            <h2
              id="gallery-heading"
              className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-white"
            >
              Field operations &amp; technical{" "}
              <span className="text-brand-accent">execution.</span>
            </h2>
          </Reveal>
          <Reveal direction="up">
            <p className="mt-4 text-[0.95rem] lg:text-[1.05rem] leading-[1.6] text-brand-concrete">
              A glimpse into our field operations, technical execution and the
              people behind every successful survey — from DGPS setups to
              drone launches across India&apos;s diverse terrain.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric masonry grid */}
        <Reveal direction="up">
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: "repeat(12, 1fr)",
              gridAutoRows: "minmax(160px, auto)",
            }}
          >
            {/* Row 1: tall left (spans 2 rows) + 2 stacked right */}
            <GalleryItem
              image={GALLERY_IMAGES[0]}
              index={0}
              onOpen={setLightboxIndex}
              className="col-span-12 sm:col-span-5"
              style={{ gridRow: "span 2", minHeight: "340px" }}
            />
            <GalleryItem
              image={GALLERY_IMAGES[1]}
              index={1}
              onOpen={setLightboxIndex}
              className="col-span-12 sm:col-span-7"
              style={{ minHeight: "160px" }}
            />
            <GalleryItem
              image={GALLERY_IMAGES[2]}
              index={2}
              onOpen={setLightboxIndex}
              className="col-span-6 sm:col-span-4"
              style={{ minHeight: "160px" }}
            />
            <GalleryItem
              image={GALLERY_IMAGES[3]}
              index={3}
              onOpen={setLightboxIndex}
              className="col-span-6 sm:col-span-3"
              style={{ minHeight: "160px" }}
            />

            {/* Row 2 (desktop): wide center + right */}
            <GalleryItem
              image={GALLERY_IMAGES[4]}
              index={4}
              onOpen={setLightboxIndex}
              className="col-span-12 sm:col-span-8"
              style={{ minHeight: "220px" }}
            />
            <GalleryItem
              image={GALLERY_IMAGES[5]}
              index={5}
              onOpen={setLightboxIndex}
              className="col-span-12 sm:col-span-4"
              style={{ minHeight: "220px" }}
            />

            {/* Row 3: 3 equal columns */}
            <GalleryItem
              image={GALLERY_IMAGES[6]}
              index={6}
              onOpen={setLightboxIndex}
              className="col-span-12 sm:col-span-4"
              style={{ minHeight: "200px" }}
            />
            <GalleryItem
              image={GALLERY_IMAGES[7]}
              index={7}
              onOpen={setLightboxIndex}
              className="col-span-12 sm:col-span-4"
              style={{ minHeight: "200px" }}
            />
            {/* Placeholder slot — add more gallery images here */}
            <div
              className="col-span-12 sm:col-span-4 relative overflow-hidden border border-dashed flex items-center justify-center"
              style={{
                minHeight: "200px",
                borderColor: "rgba(158,122,32,0.2)",
                background: "rgba(255,255,255,0.03)",
              }}
              aria-hidden="true"
            >
              <div className="text-center px-6">
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "rgba(158,122,32,0.4)" }}
                >
                  + More field photos
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "rgba(184,181,176,0.3)" }}
                >
                  Add images to gallery data
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Upload note */}
        <Reveal direction="up">
          <p className="mt-6 text-xs text-brand-concrete/50 italic">
            To add more field photographs: place images in{" "}
            <code className="font-mono text-brand-accent/60">public/images/gallery/</code> and
            update the <code className="font-mono text-brand-accent/60">GALLERY_IMAGES</code> array
            in <code className="font-mono text-brand-accent/60">src/lib/projects-data.ts</code>.
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <ProjectLightbox
          images={GALLERY_IMAGES}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
