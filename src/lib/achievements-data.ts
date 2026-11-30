/**
 * Achievements & Certifications — structured data
 *
 * Content integrity rules:
 *  – All entries here reflect only information the company has verified.
 *  – Placeholder entries are explicitly marked with  placeholder: true
 *    so they render with a "pending upload" state rather than a live image.
 *  – Certificate numbers, dates, and issuing authority details must be
 *    replaced with accurate information before production deployment.
 *  – Do NOT add ISO certifications, CMMI levels, or government registrations
 *    unless the company has shared the actual certificate documents.
 */

export interface CertificationEntry {
  id: string;
  title: string;
  issuingAuthority: string;
  certificateNumber?: string;
  issueDate?: string;
  validUntil?: string;
  validityStatus: "active" | "pending" | "placeholder";
  description: string;
  /** Relative path under /public — omit if no asset is available yet */
  imageUrl?: string;
  imageAlt?: string;
  /** True = image slot not yet filled; renders a "pending" UI state */
  placeholder?: boolean;
}

export interface RegistrationEntry {
  id: string;
  title: string;
  registrationBody: string;
  registrationNumber?: string;
  description: string;
  placeholder?: boolean;
}

export interface AchievementEntry {
  id: string;
  category: "milestone" | "recognition" | "partnership" | "sector";
  title: string;
  description: string;
  metric?: string;
  metricLabel?: string;
}

/* ================================================================
   CERTIFICATIONS & COMPLIANCE
   ================================================================
   Add actual certificate images to /public/images/certifications/
   and update imageUrl + imageAlt for each entry.
   ================================================================ */

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "cert-udyam",
    title: "Udyam Registration Certificate",
    issuingAuthority: "Ministry of Micro, Small and Medium Enterprises (MoMSME), Government of India",
    certificateNumber: "UDYAM-MP-10-0164289",
    issueDate: "07 May 2026",
    validityStatus: "active",
    placeholder: false,
    description:
      "Panchasheel Geo Infra Solution is registered as a Micro Enterprise under the Government of India's Udyam Registration portal, issued by the Ministry of MSME. This registration confirms the company's formal MSME status under NIC code 63119 (Information services — data processing and hosting), enabling eligibility for government procurement preferences, priority-sector schemes, and MSME-specific benefits.",
    imageUrl: "/images/certifications/udyam-certificate.png",
    imageAlt: "Udyam MSME Registration Certificate — Panchasheel Geo Infra Solutions",
  },
  {
    id: "cert-gst",
    title: "GST Registration Certificate",
    issuingAuthority: "Goods and Services Tax (GST) Council, Government of India",
    certificateNumber: "23ERHPP0969P1Z1",
    issueDate: "20 June 2026",
    validityStatus: "active",
    placeholder: false,
    description:
      "Panchasheel Geo Infra Solution holds a valid Regular GST registration (Form GST REG-06) under the Goods and Services Tax framework. The GSTIN 23ERHPP0969P1Z1 reflects the company's full indirect-tax compliance as a proprietorship firm operating in Madhya Pradesh, ensuring lawful B2B billing, project invoicing, and eligibility for government and institutional project engagements.",
    imageUrl: "/images/certifications/gst-certificate.png",
    imageAlt: "GST Registration Certificate — Panchasheel Geo Infra Solutions",
  },
  {
    id: "cert-gumasta",
    title: "Shop & Establishment Registration (Gumasta)",
    issuingAuthority: "District Labour Office, Bhopal — Government of Madhya Pradesh",
    certificateNumber: "BHOP260622SE002348",
    issueDate: "22 June 2026",
    validUntil: "Life Time",
    validityStatus: "active",
    placeholder: false,
    description:
      "Panchasheel Geo Infra Solution holds a valid Shop & Establishment (Gumasta) registration issued by the District Labour Office, Bhopal under the Madhya Pradesh Dukan aur Sthapana Adhiniyam, 1958. This registration is mandatory for all commercial establishments operating in Madhya Pradesh and confirms the company's legal authority to conduct business from its registered premises in Bhopal.",
    imageUrl: "/images/certifications/gumasta-certificate.png",
    imageAlt: "Shop & Establishment (Gumasta) Registration Certificate — Panchasheel Geo Infra Solutions",
  },
];

/* ================================================================
   REGISTRATIONS & EMPANELMENTS
   ================================================================ */

export const REGISTRATIONS: RegistrationEntry[] = [
  {
    id: "reg-msme",
    title: "Udyam Registered Micro Enterprise",
    registrationBody: "Ministry of MSME, Government of India",
    registrationNumber: "UDYAM-MP-10-0164289",
    placeholder: false,
    description:
      "Registered micro enterprise under the Government of India's Udyam portal (effective 07 May 2026), enabling participation in public tenders with MSME preference and access to government schemes.",
  },
  {
    id: "reg-gumasta",
    title: "Shop & Establishment (Gumasta) Licensed",
    registrationBody: "District Labour Office, Bhopal — Govt. of Madhya Pradesh",
    registrationNumber: "BHOP260622SE002348",
    placeholder: false,
    description:
      "Duly registered commercial establishment under the Madhya Pradesh Dukan aur Sthapana Adhiniyam, 1958, confirming legal authority to operate from the company's registered Bhopal premises.",
  },
  {
    id: "reg-gst",
    title: "GST Registered — Regular Taxpayer",
    registrationBody: "GST Council, Government of India",
    registrationNumber: "23ERHPP0969P1Z1",
    placeholder: false,
    description:
      "Active Regular GST registrant (effective 20 June 2026) ensuring full indirect-tax compliance for all surveying engagements, government project billing, and B2B invoicing across India.",
  },
];

/* ================================================================
   ACHIEVEMENTS & RECOGNITION
   ================================================================
   Only confirmed, verifiable milestones are included.
   Unverified entries are omitted entirely rather than estimated.
   ================================================================ */

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: "ach-projects",
    category: "milestone",
    title: "150+ Projects Executed",
    description:
      "Successfully completed over 150 geospatial and infrastructure surveying projects spanning highways, railways, mining, solar energy, transmission lines, and smart-city initiatives across India.",
    metric: "150+",
    metricLabel: "Projects",
  },
  {
    id: "ach-coverage",
    category: "milestone",
    title: "1,00,000+ Acres Surveyed",
    description:
      "Captured and processed geospatial data covering more than 1,00,000 acres across diverse terrains, delivering reliable inputs for large-scale engineering design and planning.",
    metric: "1,00,000+",
    metricLabel: "Acres",
  },
  {
    id: "ach-pan-india",
    category: "milestone",
    title: "PAN India Operations",
    description:
      "Active project execution across multiple states and union territories, demonstrating the operational depth and logistics capability to mobilise survey teams and equipment anywhere in India.",
    metric: "PAN",
    metricLabel: "India",
  },
  {
    id: "ach-technologies",
    category: "milestone",
    title: "6 Survey Technologies",
    description:
      "Full-spectrum survey capability — DGPS, Drone / UAV, LiDAR, Total Station, Thermal Imaging, and GIS — allows Panchasheel to select the optimal technique for any terrain or project requirement.",
    metric: "6",
    metricLabel: "Technologies",
  },
  {
    id: "ach-sectors",
    category: "sector",
    title: "Multi-Sector Project Experience",
    description:
      "Track record across highways, railways, mining operations, solar power plants, power transmission corridors, water resource projects, smart cities, and construction — building a broad base of domain knowledge.",
  },
  {
    id: "ach-bhopal",
    category: "milestone",
    title: "Headquartered in Bhopal, Serving Nationally",
    description:
      "Established in Bhopal, Madhya Pradesh, Panchasheel Geo Infra Solutions has grown from a regional operation to a PAN-India survey service provider, with project deployments across diverse geographies.",
  },
];
