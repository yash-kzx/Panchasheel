"use client";

import Image from "next/image";
import { useState } from "react";
import Shield from "lucide-react/dist/esm/icons/shield";
import ImageOff from "lucide-react/dist/esm/icons/image-off";
import X from "lucide-react/dist/esm/icons/x";
import ZoomIn from "lucide-react/dist/esm/icons/zoom-in";
import { Reveal } from "@/components/ui/reveal";
import type { CertificationEntry } from "@/lib/achievements-data";

/* ================================================================
   LIGHTBOX — full-size certificate viewer
   ================================================================ */
function CertLightbox({
  entry,
  onClose,
}: {
  entry: CertificationEntry;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
      style={{ backgroundColor: "rgba(26,36,54,0.92)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`${entry.title} certificate`}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Close certificate viewer"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Certificate image */}
      <div
        className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-sm shadow-2xl bg-white p-2"
        onClick={(e) => e.stopPropagation()}
      >
        {entry.imageUrl ? (
          <Image
            src={entry.imageUrl}
            alt={entry.imageAlt ?? `${entry.title} certificate`}
            width={1200}
            height={1650}
            className="max-h-[85vh] w-auto max-w-full mx-auto object-contain"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 p-20 text-brand-concrete">
            <Shield className="h-16 w-16 opacity-30" aria-hidden="true" />
            <p className="text-sm">Certificate image not yet available.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   CERTIFICATION CARD
   ================================================================ */
interface CertCardProps {
  entry: CertificationEntry;
  delay?: number;
}

export function CertCard({ entry, delay = 0 }: CertCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const hasImage = !!entry.imageUrl && !entry.placeholder;

  return (
    <>
      <Reveal direction="up" delay={delay}>
        <article
          className="group relative flex flex-col bg-white border border-border overflow-hidden transition-shadow duration-300 hover:shadow-md"
          aria-label={entry.title}
        >
          {/* Top amber accent bar */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5 bg-brand-accent origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
            aria-hidden="true"
          />

          {/* Certificate image zone */}
          <div className="relative aspect-[4/3] bg-brand-warm overflow-hidden border-b border-border">
            {hasImage && entry.imageUrl ? (
              <>
                <Image
                  src={entry.imageUrl}
                  alt={entry.imageAlt ?? `${entry.title} certificate`}
                  fill
                  className="object-contain p-6 transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Zoom overlay */}
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ backgroundColor: "rgba(26,36,54,0.45)" }}
                  aria-label={`View ${entry.title} in full size`}
                >
                  <span className="flex items-center gap-2 rounded bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-xs font-semibold text-white tracking-wide">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    View Certificate
                  </span>
                </button>
              </>
            ) : (
              /* Placeholder state */
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed"
                  style={{ borderColor: "rgba(158,122,32,0.35)" }}
                >
                  <ImageOff
                    className="h-6 w-6"
                    style={{ color: "rgba(158,122,32,0.5)" }}
                    aria-hidden="true"
                  />
                </div>
                <p
                  className="text-center text-xs font-medium leading-snug"
                  style={{ color: "rgba(90,90,90,0.65)", maxWidth: "24ch" }}
                >
                  Certificate image — pending upload
                </p>
              </div>
            )}
          </div>

          {/* Card body */}
          <div className="flex flex-col flex-1 p-6">
            {/* Status badge */}
            <div className="mb-4">
              {entry.validityStatus === "active" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Active
                </span>
              )}
              {entry.validityStatus === "placeholder" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                  Pending Upload
                </span>
              )}
              {entry.validityStatus === "pending" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-sky-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                  In Process
                </span>
              )}
            </div>

            <h3 className="text-base font-bold text-brand-charcoal leading-snug mb-1 group-hover:text-brand-accent transition-colors duration-200">
              {entry.title}
            </h3>

            <p className="text-xs font-medium text-brand-concrete uppercase tracking-[0.08em] mb-4">
              {entry.issuingAuthority}
            </p>

            <p className="text-sm leading-relaxed text-brand-slate flex-1">
              {entry.description}
            </p>

            {/* Meta — cert number / dates */}
            {(entry.certificateNumber || entry.issueDate || entry.validUntil) && (
              <dl className="mt-5 pt-4 border-t border-border grid grid-cols-2 gap-x-4 gap-y-2">
                {entry.certificateNumber && (
                  <div>
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete">
                      Cert. No.
                    </dt>
                    <dd className="text-xs font-medium text-brand-steel mt-0.5 font-mono">
                      {entry.certificateNumber}
                    </dd>
                  </div>
                )}
                {entry.issueDate && (
                  <div>
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete">
                      Issued
                    </dt>
                    <dd className="text-xs font-medium text-brand-steel mt-0.5">
                      {entry.issueDate}
                    </dd>
                  </div>
                )}
                {entry.validUntil && (
                  <div>
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-wider text-brand-concrete">
                      Valid Until
                    </dt>
                    <dd className="text-xs font-medium text-brand-steel mt-0.5">
                      {entry.validUntil}
                    </dd>
                  </div>
                )}
              </dl>
            )}

            {/* View button — only shown when there's a real image */}
            {hasImage && (
              <button
                onClick={() => setLightboxOpen(true)}
                className="mt-5 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent hover:text-brand-accent-dark transition-colors"
                aria-label={`View ${entry.title} certificate`}
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                View Certificate
              </button>
            )}
          </div>
        </article>
      </Reveal>

      {lightboxOpen && entry.imageUrl && (
        <CertLightbox entry={entry} onClose={() => setLightboxOpen(false)} />
      )}
    </>
  );
}
