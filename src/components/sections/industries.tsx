"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
  animate,
} from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import ChevronLeft from "lucide-react/dist/esm/icons/chevron-left";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right";
import Pause from "lucide-react/dist/esm/icons/pause";
import Play from "lucide-react/dist/esm/icons/play";

const INDUSTRIES = [
  {
    name: "Highways",
    image: "/images/industry-highways.avif",
    imageAlt: "Aerial drone view of a national highway corridor cutting through Indian terrain",
    capabilities: [
      "Route alignment surveys",
      "Corridor mapping",
      "Earthwork monitoring",
      "As-built documentation",
    ],
  },
  {
    name: "Railways",
    image: "/images/industry-railways.avif",
    imageAlt: "Aerial drone view of railway tracks disappearing to the horizon",
    capabilities: [
      "Track alignment surveys",
      "Corridor mapping",
      "Progress monitoring",
      "Asset documentation",
    ],
  },
  {
    name: "Mining",
    image: "/images/industry-mining.avif",
    imageAlt: "Aerial photograph of an open-cast mining operation in India",
    capabilities: [
      "Volumetric analysis",
      "Stockpile calculations",
      "Pit monitoring",
      "Terrain modelling",
    ],
  },
  {
    name: "Solar & Renewable",
    image: "/images/industry-solar.avif",
    imageAlt: "Aerial view of a large solar power plant with geometric panel arrays in Rajasthan",
    capabilities: [
      "Site suitability surveys",
      "Panel layout mapping",
      "Thermal inspections",
      "Progress monitoring",
    ],
  },
  {
    name: "Infrastructure",
    image: "/images/industry-government-infrastructure.avif",
    imageAlt: "Aerial view of major bridge infrastructure project under construction",
    capabilities: [
      "Asset documentation",
      "Land surveys",
      "GIS integration",
      "Engineering deliverables",
    ],
  },
] as const;

const SET_LEN = INDUSTRIES.length;
// Render 4 identical sets so even ultrawide viewports (> 2560px) remain filled
// with zero gaps while `x` stays normalized inside [-2 * setWidth, -setWidth).
const ITEMS = [...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES];

const AUTOPLAY_SPEED = 30; // px per second (right-to-left continuous glide)
const INTERACTION_COOLDOWN_MS = 2200;

function normalizeX(val: number, setWidth: number): number {
  if (setWidth <= 0) return val;
  let next = val;
  while (next <= -2 * setWidth) next += setWidth;
  while (next > -setWidth) next -= setWidth;
  return next;
}

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);

  const [showArrows, setShowArrows] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  // Refs for frame-accurate, zero-rerender animation state
  const setWidthRef = useRef(0);
  const stepRef = useRef(336);
  const isSeededRef = useRef(false);
  const isInViewRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const isHoveredRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const isInteractingRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const activeTweenRef = useRef<ReturnType<typeof animate> | null>(null);

  // ── Measure setWidth & card step via layout offsets ───────────────
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>(".industry-card-wrapper");
    if (cards.length < SET_LEN * 2) return;

    const firstOffset = cards[0].offsetLeft;
    const secondSetOffset = cards[SET_LEN].offsetLeft;
    const setWidth = secondSetOffset - firstOffset;
    if (setWidth <= 0) return;

    setWidthRef.current = setWidth;
    stepRef.current = setWidth / SET_LEN;

    if (!isSeededRef.current) {
      isSeededRef.current = true;
      const alignOffset = Math.max(24, (window.innerWidth - 1280) / 2 + 32);
      x.set(normalizeX(-setWidth + alignOffset, setWidth));
    } else {
      x.set(normalizeX(x.get(), setWidth));
    }
  }, [x]);

  useEffect(() => {
    const raf = requestAnimationFrame(measure);
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(raf);
    }
    const ro = new ResizeObserver(() => measure());
    ro.observe(viewport);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [measure]);

  // ── Pause when section is outside viewport ────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  // ── Pause when browser tab is inactive ────────────────────────────
  useEffect(() => {
    const onVisChange = () => {
      isTabVisibleRef.current = document.visibilityState === "visible";
    };
    onVisChange();
    document.addEventListener("visibilitychange", onVisChange);
    return () => document.removeEventListener("visibilitychange", onVisChange);
  }, []);

  // ── Continuous linear 30px/s autoplay loop ────────────────────────
  useAnimationFrame((_, delta) => {
    const setW = setWidthRef.current;
    if (
      setW <= 0 ||
      prefersReducedMotion ||
      isUserPaused ||
      !isInViewRef.current ||
      !isTabVisibleRef.current ||
      isHoveredRef.current ||
      isFocusWithinRef.current ||
      isInteractingRef.current ||
      performance.now() < cooldownUntilRef.current
    ) {
      return;
    }

    const dt = Math.min(delta, 50) / 1000;
    let next = x.get() - AUTOPLAY_SPEED * dt;
    if (next <= -2 * setW) next += setW;
    x.set(next);
  });

  // ── Smooth programmatic move (arrows / keyboard focus pan) ────────
  const tweenBy = useCallback(
    (deltaX: number) => {
      const setW = setWidthRef.current;
      if (setW <= 0) return;

      activeTweenRef.current?.stop();
      cooldownUntilRef.current = performance.now() + INTERACTION_COOLDOWN_MS;

      const start = normalizeX(x.get(), setW);
      x.set(start);

      if (prefersReducedMotion) {
        x.set(normalizeX(start + deltaX, setW));
        return;
      }

      activeTweenRef.current = animate(x, start + deltaX, {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          x.set(normalizeX(x.get(), setW));
          activeTweenRef.current = null;
        },
      });
    },
    [prefersReducedMotion, x]
  );

  const scroll = useCallback(
    (dir: "left" | "right") => {
      const step = stepRef.current;
      tweenBy(dir === "left" ? step : -step);
    },
    [tweenBy]
  );

  // ── Desktop mouse drag ────────────────────────────────────────────
  const mouseDragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    baseTranslateX: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    baseTranslateX: 0,
  });

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      const setW = setWidthRef.current;
      if (setW <= 0) return;

      activeTweenRef.current?.stop();
      isInteractingRef.current = true;

      const base = normalizeX(x.get(), setW);
      x.set(base);

      mouseDragRef.current = {
        active: true,
        moved: false,
        startX: e.clientX,
        baseTranslateX: base,
      };
    },
    [x]
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const drag = mouseDragRef.current;
      if (!drag.active) return;
      const dx = e.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) > 4) {
        drag.moved = true;
        setIsDraggingUI(true);
      }
      if (!drag.moved) return;
      const setW = setWidthRef.current;
      x.set(normalizeX(drag.baseTranslateX + dx * 1.1, setW));
    };

    const onMouseUp = () => {
      const drag = mouseDragRef.current;
      if (!drag.active) return;
      const wasMoved = drag.moved;
      drag.active = false;
      drag.moved = false;
      isInteractingRef.current = false;
      if (wasMoved) {
        cooldownUntilRef.current = performance.now() + INTERACTION_COOLDOWN_MS;
        setIsDraggingUI(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [x]);

  // ── Mobile touch / swipe (preserves vertical page scrolling) ──────
  const touchRef = useRef<{
    startX: number;
    startY: number;
    baseTranslateX: number;
    lock: "none" | "horizontal" | "vertical";
    lastX: number;
    lastTime: number;
    velocity: number;
  }>({
    startX: 0,
    startY: 0,
    baseTranslateX: 0,
    lock: "none",
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });

  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const setW = setWidthRef.current;
      if (setW <= 0) return;

      activeTweenRef.current?.stop();
      const base = normalizeX(x.get(), setW);
      x.set(base);

      const now = performance.now();
      touchRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        baseTranslateX: base,
        lock: "none",
        lastX: touch.clientX,
        lastTime: now,
        velocity: 0,
      };
    },
    [x]
  );

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const t = touchRef.current;
      const dx = touch.clientX - t.startX;
      const dy = touch.clientY - t.startY;

      if (t.lock === "none") {
        if (Math.hypot(dx, dy) < 6) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          t.lock = "horizontal";
          isInteractingRef.current = true;
        } else {
          t.lock = "vertical";
          return;
        }
      }

      if (t.lock !== "horizontal") return;

      const now = performance.now();
      const dt = now - t.lastTime;
      if (dt > 0) {
        t.velocity = ((touch.clientX - t.lastX) / dt) * 1000;
      }
      t.lastX = touch.clientX;
      t.lastTime = now;

      const setW = setWidthRef.current;
      x.set(normalizeX(t.baseTranslateX + dx, setW));
    },
    [x]
  );

  const endTouch = useCallback(() => {
    const t = touchRef.current;
    if (t.lock !== "horizontal") {
      t.lock = "none";
      return;
    }
    t.lock = "none";
    isInteractingRef.current = false;
    cooldownUntilRef.current = performance.now() + INTERACTION_COOLDOWN_MS;

    const setW = setWidthRef.current;
    if (setW <= 0 || prefersReducedMotion) return;

    // Gentle inertia glide proportional to release velocity
    const rawMomentum = t.velocity * 0.22;
    const maxMomentum = stepRef.current * 1.1;
    const clampedMomentum = Math.max(-maxMomentum, Math.min(maxMomentum, rawMomentum));

    if (Math.abs(clampedMomentum) > 12) {
      const current = normalizeX(x.get(), setW);
      x.set(current);
      activeTweenRef.current = animate(x, current + clampedMomentum, {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          x.set(normalizeX(x.get(), setW));
          activeTweenRef.current = null;
        },
      });
    }
  }, [prefersReducedMotion, x]);

  // ── Trackpad horizontal wheel support ─────────────────────────────
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) {
        return;
      }
      e.preventDefault();
      const setW = setWidthRef.current;
      if (setW <= 0) return;

      activeTweenRef.current?.stop();
      cooldownUntilRef.current = performance.now() + INTERACTION_COOLDOWN_MS;
      x.set(normalizeX(x.get() - e.deltaX, setW));
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [x]);

  // ── Ensure keyboard-focused card sits visibly inside the viewport ──
  const handleViewportFocusCapture = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      isFocusWithinRef.current = true;
      const target = e.target as HTMLElement;
      const viewport = viewportRef.current;
      if (!viewport || target.tagName !== "ARTICLE") return;

      const vpRect = viewport.getBoundingClientRect();
      const cardRect = target.getBoundingClientRect();
      const safeMargin = 48;

      if (cardRect.left < vpRect.left + safeMargin) {
        tweenBy(vpRect.left + safeMargin - cardRect.left);
      } else if (cardRect.right > vpRect.right - safeMargin) {
        tweenBy(vpRect.right - safeMargin - cardRect.right);
      }
    },
    [tweenBy]
  );

  const handleViewportBlurCapture = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        isFocusWithinRef.current = false;
      }
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="relative py-16 lg:py-24 bg-brand-charcoal overflow-hidden"
      aria-labelledby="industries-heading"
      onMouseEnter={() => setShowArrows(true)}
      onMouseLeave={() => setShowArrows(false)}
    >
      {/* Subtle textured background */}
      <div className="absolute inset-0 opacity-[0.08]">
        <Image
          src="/images/industries-infrastructure.avif"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-brand-charcoal/80" />
      </div>

      {/* ── Header ────────────────────────────────── */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 lg:mb-12">
          <div className="lg:col-span-5">
            <Reveal direction="up">
              <SectionLabel className="text-brand-accent">Industries</SectionLabel>
            </Reveal>
            <Reveal direction="up">
              <h2
                id="industries-heading"
                className="mt-3 text-3xl sm:text-[2.25rem] lg:text-[2.5rem] font-bold leading-tight tracking-tight text-white"
              >
                Surveying across
                <br />
                India&apos;s core sectors.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <Reveal direction="up">
              <p className="text-[0.95rem] lg:text-[1.05rem] leading-[1.6] text-brand-concrete">
                Our survey teams operate across India&apos;s most demanding
                infrastructure sectors — from highway corridors and railway
                tracks to active mining sites and renewable energy installations.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ── Gallery wrapper — full bleed ──────────── */}
      <Reveal direction="up">
        <div
          ref={viewportRef}
          className="relative overflow-hidden"
          style={{ touchAction: "pan-y" }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") isHoveredRef.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") isHoveredRef.current = false;
          }}
          onFocusCapture={handleViewportFocusCapture}
          onBlurCapture={handleViewportBlurCapture}
        >
          {/* Left fade indicator */}
          <div
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10"
            style={{ background: "linear-gradient(to right, #1a2436 0%, transparent 100%)" }}
            aria-hidden="true"
          />

          {/* Right fade indicator */}
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10"
            style={{ background: "linear-gradient(to left, #1a2436 0%, transparent 100%)" }}
            aria-hidden="true"
          />

          {/* Left arrow */}
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll industries left"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-brand-charcoal/80 border border-white/10 text-white backdrop-blur-sm transition-all duration-200 hover:bg-brand-accent hover:border-brand-accent hover:text-brand-charcoal focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            style={{
              opacity: showArrows ? 1 : 0,
              transition:
                "opacity 200ms ease, background-color 200ms ease, border-color 200ms ease, color 200ms ease",
            }}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Right arrow */}
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll industries right"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-brand-charcoal/80 border border-white/10 text-white backdrop-blur-sm transition-all duration-200 hover:bg-brand-accent hover:border-brand-accent hover:text-brand-charcoal focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            style={{
              opacity: showArrows ? 1 : 0,
              transition:
                "opacity 200ms ease, background-color 200ms ease, border-color 200ms ease, color 200ms ease",
            }}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Animated marquee track — GPU-accelerated transform without React re-renders */}
          <motion.div
            ref={trackRef}
            role="list"
            aria-label="Industries served"
            onMouseDown={onMouseDown}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={endTouch}
            onTouchCancel={endTouch}
            style={{
              x,
              display: "flex",
              gap: "16px",
              width: "max-content",
              paddingTop: "16px",
              paddingBottom: "32px",
              cursor: isDraggingUI ? "grabbing" : "grab",
              userSelect: isDraggingUI ? "none" : undefined,
              willChange: "transform",
            }}
          >
            {ITEMS.map((industry, idx) => {
              const isPrimary = idx >= SET_LEN && idx < SET_LEN * 2;
              return (
                <div
                  key={`${industry.name}-${idx}`}
                  className="industry-card-wrapper group flex-none"
                  aria-hidden={!isPrimary}
                  style={{
                    width: "clamp(240px, calc((100vw - 160px) / 1.3), 320px)",
                    aspectRatio: "3 / 4",
                    flexShrink: 0,
                    transition:
                      "transform 280ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 280ms ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "translateY(-7px)";
                    el.style.filter = "drop-shadow(0 20px 40px rgba(0,0,0,0.55))";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "translateY(0px)";
                    el.style.filter = "none";
                  }}
                >
                  <article
                    role="listitem"
                    tabIndex={isPrimary ? 0 : -1}
                    aria-label={isPrimary ? industry.name : undefined}
                    className="industry-card relative w-full h-full overflow-hidden rounded-sm bg-brand-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    {/* Photography — zooms on hover */}
                    <Image
                      src={industry.image}
                      alt={isPrimary ? industry.imageAlt : ""}
                      fill
                      draggable={false}
                      className="industry-photo object-cover select-none transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 33vw, 20vw"
                    />

                    {/*
                     * Base gradient — darkens further on hover for readability
                     * Two layers: persistent base + hover-intensified overlay
                     */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/10 transition-opacity duration-280" />
                    <div className="industry-hover-bg absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-280" />

                    {/* Gold tint overlay on hover */}
                    <div
                      className="industry-gold-tint absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-280"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(158,122,32,0.20) 0%, transparent 55%)",
                      }}
                    />

                    {/*
                     * Bottom content panel.
                     *
                     * Default state: title sits at the bottom with standard padding.
                     * Hover / Focus state: panel slides up, revealing capabilities.
                     */}
                    <div
                      className="industry-panel absolute left-0 right-0 bottom-0 p-6 transition-transform duration-280 ease-out group-hover:-translate-y-12"
                      style={{ willChange: "transform" }}
                    >
                      {/* Industry title — always visible */}
                      <h3 className="text-[1.2rem] font-bold text-white leading-tight tracking-wide mb-4 drop-shadow-md">
                        {industry.name}
                      </h3>

                      {/* Capabilities list — fades in on hover / keyboard focus (always visible on touch) */}
                      <ul
                        className="industry-caps space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-75"
                        aria-label={`${industry.name} capabilities`}
                      >
                        {industry.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-[0.85rem] font-medium text-white/90 leading-snug drop-shadow-sm"
                          >
                            {/* Gold tick */}
                            <span
                              className="mt-[5px] flex-shrink-0 w-[4px] h-[4px] rounded-full bg-brand-accent"
                              aria-hidden="true"
                            />
                            {cap}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Gold accent line — grows full width on hover */}
                    <div className="industry-gold-bar absolute bottom-0 left-0 w-0 h-[2px] bg-brand-accent transition-all duration-500 ease-out group-hover:w-full" />

                    {/* Subtle gold ring on hover */}
                    <div className="absolute inset-0 rounded-sm ring-1 ring-transparent transition-all duration-280 group-hover:ring-brand-accent/25" />
                  </article>
                </div>
              );
            })}
          </motion.div>

          {/* Touch device visibility + keyboard focus-visible card highlight */}
          <style>{`
            .industry-card:focus-visible .industry-panel {
              transform: translateY(-3rem);
            }
            .industry-card:focus-visible .industry-caps,
            .industry-card:focus-visible .industry-hover-bg,
            .industry-card:focus-visible .industry-gold-tint {
              opacity: 1;
            }
            .industry-card:focus-visible .industry-photo {
              transform: scale(1.05);
            }
            .industry-card:focus-visible .industry-gold-bar {
              width: 100%;
            }
            /* On touch/mobile devices (hover: none), permanently show the
               content panel and capabilities — no tap required.            */
            @media (hover: none) {
              .industry-panel {
                transform: translateY(-8px) !important;
              }
              .industry-caps {
                opacity: 1 !important;
              }
            }
          `}</style>
        </div>
      </Reveal>

      {/* Scroll hint & unobtrusive autoplay control */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 mt-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/8" aria-hidden="true" />
        <p
          className="text-[11px] font-medium tracking-[0.15em] uppercase text-brand-concrete/60"
          aria-hidden="true"
        >
          Swipe to explore
        </p>
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsUserPaused((prev) => !prev)}
            aria-pressed={isUserPaused}
            aria-label={
              isUserPaused
                ? "Resume industries carousel autoplay"
                : "Pause industries carousel autoplay"
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-stone/80 transition-colors hover:border-brand-accent/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            {isUserPaused ? (
              <>
                <Play className="h-2.5 w-2.5 text-brand-accent" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-2.5 w-2.5 text-brand-accent" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        )}
        <div className="h-px flex-1 bg-white/8" aria-hidden="true" />
      </div>
    </section>
  );
}
