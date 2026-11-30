"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import Phone from "lucide-react/dist/esm/icons/phone";
import Mail from "lucide-react/dist/esm/icons/mail";
import Globe from "lucide-react/dist/esm/icons/globe";
import Clock from "lucide-react/dist/esm/icons/clock";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Send from "lucide-react/dist/esm/icons/send";
import Loader2 from "lucide-react/dist/esm/icons/loader-2";
import CheckCircle from "lucide-react/dist/esm/icons/check-circle";
import AlertCircle from "lucide-react/dist/esm/icons/alert-circle";
import ExternalLink from "lucide-react/dist/esm/icons/external-link";
import { Reveal } from "@/components/ui/reveal";
import { CONTACT } from "@/lib/constants";
import { EnquirySchema, SERVICE_OPTIONS, type EnquiryData } from "@/lib/enquiry-schema";

/* ── Contact constants ───────────────────────────────────────────────────── */
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=23.2588008%2C77.4272401";

const BUSINESS_HOURS = [
  { day: "Monday – Friday", hours: "8:00 AM – 11:00 PM", closed: false },
  { day: "Saturday", hours: "8:00 AM – 11:00 PM", closed: false },
  { day: "Sunday", hours: "Closed", closed: true },
];

const INITIAL_FIELDS: EnquiryData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  projectLocation: "",
  message: "",
};

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

/* ── Contact Info Card ───────────────────────────────────────────────────── */
function ContactInfoCard({
  icon: Icon,
  label,
  children,
  delay = 0,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal direction="up" delay={delay} className="h-full">
      <div
        className="bg-white border border-[#e8e5e0] rounded-[12px] p-6 h-full flex flex-col items-center text-center"
        style={{
          boxShadow:
            "0 4px 20px rgba(26,36,54,0.08), 0 1px 4px rgba(26,36,54,0.04)",
        }}
      >
        {/* Icon */}
        <div
          className="flex h-10 w-10 items-center justify-center flex-shrink-0 rounded-[6px] mb-2.5"
          style={{ backgroundColor: "rgba(158,122,32,0.10)", border: "1px solid rgba(158,122,32,0.25)" }}
        >
          <Icon className="h-[18px] w-[18px]" style={{ color: "#9e7a20" }} aria-hidden="true" />
        </div>
        {/* Label */}
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-brand-concrete mb-1.5">
          {label}
        </p>
        {/* Content */}
        <div className="w-full text-sm leading-relaxed text-brand-slate">{children}</div>
      </div>
    </Reveal>
  );
}

/* ── Contact Form ────────────────────────────────────────────────────────── */
function ContactForm() {
  const searchParams = useSearchParams();
  const [fields, setFields] = useState<EnquiryData>(() => {
    const svc = searchParams.get("service");
    return {
      ...INITIAL_FIELDS,
      service:
        svc && (SERVICE_OPTIONS as readonly string[]).includes(svc) ? svc : "",
    };
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof EnquiryData, string>>>({});
  const [formState, setFormState] = useState<FormState>({ status: "idle" });
  const [company, setCompany] = useState("");

  const isLoading = formState.status === "loading";

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof EnquiryData]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (company) return; // honeypot

    const parsed = EnquirySchema.safeParse(fields);
    if (!parsed.success) {
      const errors: Partial<Record<keyof EnquiryData, string>> = {};
      for (const [key, msgs] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (msgs?.[0]) errors[key as keyof EnquiryData] = msgs[0];
      }
      setFieldErrors(errors);
      return;
    }

    setFormState({ status: "loading" });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();

      if (json.success) {
        setFormState({ status: "success", message: json.message });
        setFields(INITIAL_FIELDS);
        setFieldErrors({});
      } else {
        if (json.fieldErrors) {
          const errors: Partial<Record<keyof EnquiryData, string>> = {};
          for (const [key, msgs] of Object.entries(json.fieldErrors as Record<string, string[]>)) {
            if (msgs?.[0]) errors[key as keyof EnquiryData] = msgs[0] as string;
          }
          setFieldErrors(errors);
        }
        setFormState({ status: "error", message: json.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setFormState({
        status: "error",
        message: "Could not reach the server. Please check your connection and try again.",
      });
    }
  }

  const inputClass = (field: keyof EnquiryData) =>
    `w-full rounded-[6px] border bg-white px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-concrete/60 focus:outline-none focus:ring-1 transition-colors disabled:opacity-50 ${
      fieldErrors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-500"
        : "border-[#d6d3ce] focus:border-brand-accent focus:ring-brand-accent"
    }`;

  return (
    <div className="bg-white border border-[#e8e5e0] rounded-[12px] p-8 lg:p-10" style={{ boxShadow: "0 2px 12px rgba(26,36,54,0.07)" }}>
      <Reveal direction="up">
        <h2
          id="contact-form-heading"
          className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-brand-charcoal mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Send Us a Message
        </h2>
        <p className="text-sm text-brand-slate mb-8">
          Share your project requirements and our team will get in touch with you.
        </p>
      </Reveal>

      {/* Success state */}
      {formState.status === "success" ? (
        <Reveal direction="up">
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-4 rounded-[8px] border border-brand-accent/30 bg-brand-accent-light px-6 py-5"
          >
            <CheckCircle className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-brand-charcoal">Enquiry sent successfully</p>
              <p className="mt-1 text-sm text-brand-slate">{formState.message}</p>
              <button
                onClick={() => setFormState({ status: "idle" })}
                className="mt-4 text-xs font-semibold text-brand-accent hover:underline"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </Reveal>
      ) : (
        <Reveal direction="up" delay={0.05}>
          <form onSubmit={handleSubmit} aria-label="Contact enquiry form" noValidate>
            {/* Honeypot */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}>
              <label htmlFor="contact-company-hp">Company</label>
              <input
                id="contact-company-hp"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="space-y-5">
              {/* Row 1 — Full Name + Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cf-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-slate mb-2">
                    Full Name <span className="text-brand-accent" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="cf-name"
                    name="name"
                    required
                    autoComplete="name"
                    disabled={isLoading}
                    value={fields.name}
                    onChange={handleChange}
                    aria-invalid={!!fieldErrors.name}
                    aria-describedby={fieldErrors.name ? "err-name" : undefined}
                    className={inputClass("name")}
                    placeholder="Your full name"
                  />
                  {fieldErrors.name && (
                    <p id="err-name" className="mt-1.5 text-xs text-red-600" role="alert">{fieldErrors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="cf-location" className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-slate mb-2">
                    Company Name{" "}
                    <span className="text-brand-concrete font-normal normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="cf-location"
                    name="projectLocation"
                    autoComplete="organization"
                    disabled={isLoading}
                    value={fields.projectLocation}
                    onChange={handleChange}
                    className={inputClass("projectLocation")}
                    placeholder="Your company or organisation"
                  />
                </div>
              </div>

              {/* Row 2 — Phone + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cf-phone" className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-slate mb-2">
                    Phone Number <span className="text-brand-accent" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="tel"
                    id="cf-phone"
                    name="phone"
                    required
                    autoComplete="tel"
                    disabled={isLoading}
                    value={fields.phone}
                    onChange={handleChange}
                    aria-invalid={!!fieldErrors.phone}
                    aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
                    className={inputClass("phone")}
                    placeholder="+91"
                  />
                  {fieldErrors.phone && (
                    <p id="err-phone" className="mt-1.5 text-xs text-red-600" role="alert">{fieldErrors.phone}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="cf-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-slate mb-2">
                    Email Address <span className="text-brand-accent" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="cf-email"
                    name="email"
                    required
                    autoComplete="email"
                    disabled={isLoading}
                    value={fields.email}
                    onChange={handleChange}
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby={fieldErrors.email ? "err-email" : undefined}
                    className={inputClass("email")}
                    placeholder="you@company.com"
                  />
                  {fieldErrors.email && (
                    <p id="err-email" className="mt-1.5 text-xs text-red-600" role="alert">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Row 3 — Service dropdown */}
              <div>
                <label htmlFor="cf-service" className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-slate mb-2">
                  Service Required{" "}
                  <span className="text-brand-concrete font-normal normal-case tracking-normal">(optional)</span>
                </label>
                <select
                  id="cf-service"
                  name="service"
                  disabled={isLoading}
                  value={fields.service}
                  onChange={handleChange}
                  className="w-full rounded-[6px] border border-[#d6d3ce] bg-white px-4 py-3 text-sm text-brand-charcoal focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors disabled:opacity-50"
                >
                  <option value="">Select a service…</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Row 4 — Project details */}
              <div>
                <label htmlFor="cf-message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-slate mb-2">
                  Project Details <span className="text-brand-accent" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  required
                  disabled={isLoading}
                  value={fields.message}
                  onChange={handleChange}
                  aria-invalid={!!fieldErrors.message}
                  aria-describedby={fieldErrors.message ? "err-message" : undefined}
                  className={`${inputClass("message")} resize-none`}
                  placeholder="Tell us about your project requirements, location, timeline, and any specific surveying needs."
                />
                {fieldErrors.message && (
                  <p id="err-message" className="mt-1.5 text-xs text-red-600" role="alert">{fieldErrors.message}</p>
                )}
              </div>

              {/* Error banner */}
              {formState.status === "error" && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex items-start gap-3 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3"
                >
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-red-700">{formState.message}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-[8px] inline-flex items-center justify-center gap-2 py-4 text-sm font-semibold text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: isLoading
                    ? "linear-gradient(135deg, #9e7a20 0%, #7a5e18 100%)"
                    : "linear-gradient(135deg, #9e7a20 0%, #7a5e18 100%)",
                }}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      )}
    </div>
  );
}

/* ── Map Card ────────────────────────────────────────────────────────────── */
function MapCard() {
  return (
    <Reveal direction="up">
      <div className="bg-white border border-[#e8e5e0] rounded-[12px] overflow-hidden" style={{ boxShadow: "0 2px 12px rgba(26,36,54,0.07)" }}>
        <div className="px-6 pt-6 pb-4">
          <h3 className="text-base font-bold text-brand-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
            Visit Our Office
          </h3>
        </div>
        {/* Map iframe */}
        <div className="px-6">
          <div className="relative w-full rounded-[8px] overflow-hidden border border-[#e8e5e0]" style={{ height: "240px" }}>
            <iframe
              src="https://www.google.com/maps?q=23.2588008,77.4272401&z=16&output=embed"
              width="100%"
              height="240"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Panchasheel Geo Infra Solutions office location map"
              aria-label="Interactive map showing Panchasheel office location in Ashoka Garden, Bhopal"
            />
          </div>
        </div>
        <div className="mt-4 px-6 py-4 border-t border-[#e8e5e0] flex items-center justify-between gap-4">
          <p className="text-xs text-brand-slate leading-relaxed">
            {CONTACT.address.line1}, {CONTACT.address.line2},<br />
            {CONTACT.address.city}, {CONTACT.address.state} – {CONTACT.address.pin}
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap"
            style={{ color: "#9e7a20" }}
            aria-label="Open office location in Google Maps"
          >
            Get Directions
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Business Hours Card ─────────────────────────────────────────────────── */
function HoursCard() {
  return (
    <Reveal direction="up" delay={0.08}>
      <div className="bg-white border border-[#e8e5e0] rounded-[12px] p-6" style={{ boxShadow: "0 2px 12px rgba(26,36,54,0.07)" }}>
        <div className="flex items-center gap-3 mb-5">
          <div
            className="flex h-9 w-9 items-center justify-center flex-shrink-0 rounded-[6px]"
            style={{ backgroundColor: "rgba(158,122,32,0.10)", border: "1px solid rgba(158,122,32,0.25)" }}
          >
            <Clock className="h-4 w-4" style={{ color: "#9e7a20" }} aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-brand-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
            Business Hours
          </h3>
        </div>
        <dl className="space-y-0">
          {BUSINESS_HOURS.map((row, i) => (
            <div
              key={row.day}
              className={`flex items-center justify-between py-3 text-sm ${
                i < BUSINESS_HOURS.length - 1 ? "border-b border-[#e8e5e0]" : ""
              }`}
            >
              <dt className="text-brand-slate">{row.day}</dt>
              <dd
                className={`font-medium ${row.closed ? "text-red-500" : "text-brand-charcoal"}`}
              >
                {row.hours}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[0.65rem] text-brand-concrete">All times in Indian Standard Time (IST)</p>
      </div>
    </Reveal>
  );
}

/* ── Website Card ────────────────────────────────────────────────────────── */
function WebsiteCard() {
  return (
    <Reveal direction="up" delay={0.14}>
      <div
        className="rounded-[12px] p-6 flex items-center gap-5"
        style={{ backgroundColor: "#1a2436", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div
          className="flex h-10 w-10 items-center justify-center flex-shrink-0 rounded-[6px]"
          style={{ backgroundColor: "rgba(158,122,32,0.18)", border: "1px solid rgba(158,122,32,0.35)" }}
        >
          <Globe className="h-4 w-4" style={{ color: "#9e7a20" }} aria-hidden="true" />
        </div>
        <div>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            Visit Our Website
          </p>
          <a
            href="https://www.panchasheelgeoinfra.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-white hover:underline"
            aria-label="Visit Panchasheel Geo Infra Solutions website"
          >
            www.panchasheelgeoinfra.com
          </a>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Main Contact Page ───────────────────────────────────────────────────── */
export function ContactPage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#1a2436", paddingTop: "104px" }}
        aria-label="Contact Panchasheel Geo Infra Solutions"
      >
        {/* Engineering grid overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />
        {/* Subtle warm gradient wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(158,122,32,0.08) 0%, transparent 60%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Hero text — centred, with generous bottom padding for the overlapping cards */}
          <div className="pt-16 pb-40 lg:pt-20 lg:pb-48 text-center max-w-3xl mx-auto">
            <Reveal direction="up">
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="block h-px w-8 flex-shrink-0" style={{ backgroundColor: "#9e7a20" }} aria-hidden="true" />
                <span className="text-[0.625rem] font-semibold uppercase tracking-[0.3em]" style={{ color: "#9e7a20" }}>
                  Let&apos;s Work Together
                </span>
                <span className="block h-px w-8 flex-shrink-0" style={{ backgroundColor: "#9e7a20" }} aria-hidden="true" />
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.05}>
              <h1
                className="font-bold leading-[1.06] tracking-tight text-white"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontFamily: "var(--font-heading)" }}
              >
                Get in Touch with{" "}
                <span style={{ color: "#b8b5b0" }}>Panchasheel</span>
              </h1>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <p
                className="mt-5 text-sm lg:text-base leading-relaxed mx-auto"
                style={{ color: "rgba(184,181,176,0.75)", maxWidth: "52ch" }}
              >
                Professional surveying and geospatial solutions tailored to your project requirements.
                Connect with our team to discuss your next infrastructure project.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── OVERLAPPING CARDS + MAIN CONTENT SECTION ───────────────────── */}
      <section
        className="relative bg-brand-warm flow-root pb-20 lg:pb-24"
        aria-labelledby="contact-form-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Overlapping contact cards — 50% over dark navy hero, 50% over warm off-white */}
          <div className="relative z-10 -mt-28 max-w-[1100px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {/* Card 1 — Office */}
              <ContactInfoCard icon={MapPin} label="Our Office" delay={0}>
                <address className="not-italic text-brand-charcoal leading-relaxed">
                  {CONTACT.address.line1}<br />
                  {CONTACT.address.line2}<br />
                  {CONTACT.address.city}, {CONTACT.address.state} – {CONTACT.address.pin}<br />
                  {CONTACT.address.country}
                </address>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 mt-2 text-xs font-semibold transition-opacity hover:opacity-75"
                  style={{ color: "#9e7a20" }}
                  aria-label="Get directions to Panchasheel Geo Infra Solutions office"
                >
                  Get Directions
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </ContactInfoCard>

              {/* Card 2 — Phone */}
              <ContactInfoCard icon={Phone} label="Call Us" delay={0.07}>
                <a
                  href={`tel:${CONTACT.phone[0].replace(/\s/g, "")}`}
                  className="block text-base font-semibold text-brand-charcoal hover:text-brand-accent transition-colors"
                >
                  {CONTACT.phone[0]}
                </a>
                {CONTACT.phone[1] && (
                  <a
                    href={`tel:${CONTACT.phone[1].replace(/\s/g, "")}`}
                    className="block text-base font-semibold text-brand-charcoal hover:text-brand-accent transition-colors mt-1"
                  >
                    {CONTACT.phone[1]}
                  </a>
                )}
                <p className="mt-2 text-xs text-brand-concrete">Monday – Saturday, 8 AM – 11 PM IST</p>
              </ContactInfoCard>

              {/* Card 3 — Email */}
              <ContactInfoCard icon={Mail} label="Email Us" delay={0.14}>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="block text-sm font-semibold text-brand-charcoal hover:text-brand-accent transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
                <p className="mt-2 text-xs text-brand-concrete">We respond within 24–48 business hours.</p>
              </ContactInfoCard>
            </div>
          </div>

          <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* LEFT — Form (58%) */}
            <div className="lg:col-span-7 order-1">
              <ContactForm />
            </div>

            {/* RIGHT — Info cards (42%) */}
            <div className="lg:col-span-5 order-2 flex flex-col gap-6">
              <MapCard />
              <HoursCard />
              <WebsiteCard />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
