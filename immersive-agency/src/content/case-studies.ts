export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[];
  excerpt: string;
  challenge: string;
  approach: string;
  solution: string;
  deliverables: string[];
  outcomes: string[];
  image: string;
  accent: string;
  featured: boolean;
  isSample: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "luma-clinic-lead-engine",
    title: "A lead engine built for intent.",
    client: "Sample Client — Luma Clinic (concept)",
    industry: "Healthcare",
    services: ["Google Ads Management", "Landing Page Optimization", "Conversion Tracking"],
    excerpt: "A sample concept project showing how a local healthcare provider could capture high-intent searches and turn them into qualified appointment requests.",
    challenge: "A growing clinic needed a reliable way to attract the right patients without wasting budget on irrelevant clicks.",
    approach: "We mapped search intent, rebuilt campaign structure, and designed a conversion path focused on booked consultations.",
    solution: "A search-led Google Ads system with dedicated landing pages, call tracking, and ongoing optimization.",
    deliverables: ["Search campaign structure", "Ad copy & extensions", "Landing page wireframe", "GA4 + conversion tracking", "Monthly reporting framework"],
    outcomes: ["Sample project — no real performance figures claimed.", "Designed to improve lead quality and tracking clarity.", "Built as a scalable acquisition foundation."],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop",
    accent: "#4285F4",
    featured: true,
    isSample: true,
  },
  {
    slug: "northlane-commerce-growth",
    title: "A storefront that sells the story.",
    client: "Sample Client — Northlane (concept)",
    industry: "E-commerce",
    services: ["E-commerce Development", "Google Ads Management", "CRO"],
    excerpt: "A sample concept project for a modern retail brand combining a premium storefront with performance marketing foundations.",
    challenge: "The brand needed a digital presence that matched product quality and a paid media system that could scale profitably.",
    approach: "We paired a conversion-focused storefront with shopping/search campaigns and a clean measurement setup.",
    solution: "A refined e-commerce experience supported by intent-based ads and product-focused creative.",
    deliverables: ["Storefront UX direction", "Product page structure", "Shopping campaign plan", "Conversion tracking plan", "Creative direction"],
    outcomes: ["Sample project — no real revenue figures claimed.", "Designed to reduce friction from browse to checkout.", "Built for measurable, scalable growth."],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
    accent: "#D7FF3A",
    featured: true,
    isSample: true,
  },
  {
    slug: "harbor-support-experience",
    title: "Support that feels human at scale.",
    client: "Sample Client — Harbor Tech (concept)",
    industry: "SaaS",
    services: ["Customer Support Outsourcing", "AI Automation", "Workflow Automation"],
    excerpt: "A sample concept project showing how a SaaS company could combine human support with automation for faster, calmer customer experiences.",
    challenge: "A growing software business was struggling to keep response times consistent as volume increased.",
    approach: "We designed a support workflow with clear escalation paths, AI-assisted triage, and knowledge base integration.",
    solution: "A blended support system that handles routine questions quickly and routes complex issues to the right people.",
    deliverables: ["Support workflow map", "AI triage concept", "Helpdesk setup plan", "QA framework", "Reporting dashboard outline"],
    outcomes: ["Sample project — no real performance figures claimed.", "Designed to improve response consistency and customer satisfaction.", "Built to scale without losing the human touch."],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
    accent: "#6C8CFF",
    featured: true,
    isSample: true,
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);