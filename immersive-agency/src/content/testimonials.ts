export type Review = {
  id: string;
  createdAt: string;
  name: string;
  role?: string;
  company?: string;
  industry?: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
  serviceSlug?: string;
  featured: boolean;
  published: boolean;
  isSample: boolean;
  sortOrder: number;
};

/**
 * Published sample reviews used as a safe fallback before the store responds.
 * They are intentionally labelled as sample content wherever they are rendered.
 * Real, approved client reviews can be added from the admin Reviews tab.
 */
export const sampleTestimonials: Review[] = [
  {
    id: "t-sample-1",
    createdAt: "2026-11-18T00:00:00.000Z",
    name: "Maya R.",
    role: "Marketing Director",
    company: "E-commerce brand",
    industry: "E-commerce",
    quote:
      "Avidon rebuilt our Google Ads around margin, not vanity clicks. Within the first quarter we could see which search terms were creating qualified orders — and which ones had been quietly draining budget. The weekly signal reviews keep everyone aligned.",
    rating: 5,
    serviceSlug: "google-ads-management",
    featured: true,
    published: true,
    isSample: true,
    sortOrder: 1,
  },
  {
    id: "t-sample-2",
    createdAt: "2026-10-26T00:00:00.000Z",
    name: "Daniel K.",
    role: "Founder",
    company: "Home services company",
    industry: "Home Services",
    quote:
      "We had tried Google Ads before and assumed it just didn't work for our trade. The difference was the structure: tight geo targeting, call tracking, and landing pages that actually answer the customer's question. Our calendar is fuller and we finally know what a booked job costs us.",
    rating: 5,
    serviceSlug: "google-ads-management",
    featured: true,
    published: true,
    isSample: true,
    sortOrder: 2,
  },
  {
    id: "t-sample-3",
    createdAt: "2026-09-30T00:00:00.000Z",
    name: "Priya S.",
    role: "Head of Growth",
    company: "B2B SaaS company",
    industry: "SaaS & Technology",
    quote:
      "The new site feels like our product, not a template. Avidon mapped the buying journey before a single pixel was designed, then built fast pages and clear demo paths. The handoff was documented, and our team can update everything without calling a developer.",
    rating: 5,
    serviceSlug: "web-development",
    featured: true,
    published: true,
    isSample: true,
    sortOrder: 3,
  },
  {
    id: "t-sample-4",
    createdAt: "2026-09-12T00:00:00.000Z",
    name: "Marcus T.",
    role: "Operations Manager",
    company: "Consumer services company",
    industry: "Professional Services",
    quote:
      "Bringing in a dedicated support pod took real pressure off our in-house team. Onboarding was thorough and the reporting is transparent. The first month needed some calibration on tone and escalation rules, but the response since then has been strong and consistent.",
    rating: 4,
    serviceSlug: "customer-support",
    featured: false,
    published: true,
    isSample: true,
    sortOrder: 4,
  },
  {
    id: "t-sample-5",
    createdAt: "2026-08-21T00:00:00.000Z",
    name: "Elena V.",
    role: "Chief Operating Officer",
    company: "Professional services firm",
    industry: "Professional Services",
    quote:
      "The audit was refreshingly honest. They didn't try to automate everything; they focused on the handoffs that were slowing us down. Our intake, document collection, and CRM updates now run as one flow, and our team gets hours back every week.",
    rating: 5,
    serviceSlug: "ai-automation",
    featured: false,
    published: true,
    isSample: true,
    sortOrder: 5,
  },
  {
    id: "t-sample-6",
    createdAt: "2026-08-04T00:00:00.000Z",
    name: "Jordan L.",
    role: "Managing Partner",
    company: "Real estate group",
    industry: "Real Estate",
    quote:
      "Avidon built a patient, human follow-up process behind our lead campaigns. Every inquiry gets a response quickly, the qualification questions are consistent, and our agents only spend time with people who are serious. The visibility from lead to appointment is the part we value most.",
    rating: 5,
    serviceSlug: "lead-generation",
    featured: false,
    published: true,
    isSample: true,
    sortOrder: 6,
  },
];
