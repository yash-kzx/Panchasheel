"use client";

import Image from "next/image";
import { useState } from "react";
import X from "lucide-react/dist/esm/icons/x";
import ZoomIn from "lucide-react/dist/esm/icons/zoom-in";
import ChevronLeft from "lucide-react/dist/esm/icons/chevron-left";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right";
import type { GalleryImage } from "@/lib/projects-data";

interface ProjectLightboxProps {
  images: GalleryImage[];
  initialIndex: number;
  onClose: () => void;
}

export function ProjectLightbox({
  images,
  initialIndex,
  onClose,
}: ProjectLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const current = images[currentIndex];

  const prev = () =>
    setCurrentIndex((i) => (i - 1 + images.length) % images.length);
  const next = () =>
    setCurrentIndex((i) => (i + 1) % images.length);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(26,36,54,0.95)" }}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Close gallery"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Prev */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-white/10 text-white transition-colors hover:bg-brand-accent"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Image */}
      <div
        className="relative max-h-[85vh] max-w-5xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={current.src}
          alt={current.alt}
          width={1400}
          height={900}
          className="w-full h-auto object-contain max-h-[85vh]"
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        {current.caption && (
          <div
            className="absolute bottom-0 left-0 right-0 px-6 py-4"
            style={{ background: "linear-gradient(to top, rgba(26,36,54,0.9) 0%, transparent 100%)" }}
          >
            <p className="text-sm text-white/85">{current.caption}</p>
          </div>
        )}
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-white/10 text-white transition-colors hover:bg-brand-accent"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Counter */}
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/50 font-mono">
        {currentIndex + 1} / {images.length}
      </p>
    </div>
  );
}

/* ================================================================
   GALLERY ITEM
   ================================================================ */
interface GalleryItemProps {
  image: GalleryImage;
  index: number;
  onOpen: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

export function GalleryItem({ image, index, onOpen, className = "", style }: GalleryItemProps) {
  return (
    <div
      className={`group relative overflow-hidden cursor-pointer bg-brand-stone/20 ${className}`}
      style={style}
      onClick={() => onOpen(index)}
      role="button"
      tabIndex={0}
      aria-label={`View: ${image.caption ?? image.alt}`}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onOpen(index); }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Dark overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "rgba(26,36,54,0.5)" }}
        aria-hidden="true"
      />

      {/* Zoom icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white border border-white/30"
          style={{ backdropFilter: "blur(4px)", background: "rgba(26,36,54,0.4)" }}
        >
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          View
        </span>
      </div>

      {/* Caption */}
      {image.caption && (
        <div
          className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
          style={{ background: "linear-gradient(to top, rgba(26,36,54,0.9) 0%, transparent 100%)" }}
        >
          <p className="text-xs text-white/85 font-medium">{image.caption}</p>
        </div>
      )}

      {/* Amber bottom accent */}
      <div
        className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-brand-accent transition-all duration-500 ease-out"
        aria-hidden="true"
      />
    </div>
  );
}
