export type NavItem = {
  label: string;
  href: string;
  description?: string;
  featured?: boolean;
};

export type NavGroup = {
  label: string;
  href: string;
  items: NavItem[];
};

export const mainNav = [
  { label: "Services", href: "/services", mega: true },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceNavGroups: NavGroup[] = [
  {
    label: "Performance Marketing",
    href: "/services/google-ads-management",
    items: [
      { label: "Google Ads Management", href: "/services/google-ads-management", description: "Search, Display, YouTube, Shopping & Performance Max.", featured: true },
      { label: "Search Advertising", href: "/services/google-ads-management#search", description: "Capture high-intent demand at the moment it matters." },
      { label: "PPC & Paid Media", href: "/services/ppc-management", description: "Full-funnel paid campaigns built for ROI." },
      { label: "Meta Ads Management", href: "/services/meta-ads", description: "Paid social that turns attention into action." },
      { label: "Conversion Rate Optimization", href: "/services/conversion-rate-optimization", description: "Turn more clicks into customers." },
      { label: "Analytics & Tracking", href: "/services/analytics-tracking", description: "GA4, GTM, and conversion tracking done right." },
    ],
  },
  {
    label: "Web & Technology",
    href: "/services/web-development",
    items: [
      { label: "Web Development", href: "/services/web-development", description: "Fast, beautiful websites built to convert." },
      { label: "E-commerce Development", href: "/services/ecommerce-development", description: "Stores designed to sell." },
      { label: "Web Applications", href: "/services/web-applications", description: "Custom platforms that power your business." },
      { label: "Software Development", href: "/services/software-development", description: "Tailored software, built for scale." },
      { label: "Mobile App Development", href: "/services/mobile-app-development", description: "iOS and Android experiences users love." },
      { label: "UI/UX Design", href: "/services/ui-ux-design", description: "Interfaces that feel effortless." },
    ],
  },
  {
    label: "AI & Automation",
    href: "/services/ai-automation",
    items: [
      { label: "AI Automation", href: "/services/ai-automation", description: "Intelligent workflows that run your business." },
      { label: "AI Chatbots & Voice Agents", href: "/services/ai-chatbots", description: "24/7 conversations that qualify and convert." },
      { label: "CRM & Workflow Automation", href: "/services/workflow-automation", description: "Connect your tools. Eliminate busywork." },
    ],
  },
  {
    label: "Call Center & Sales",
    href: "/services/call-center-services",
    items: [
      { label: "Call Center Services", href: "/services/call-center-services", description: "Inbound and outbound teams that represent your brand." },
      { label: "Customer Support Outsourcing", href: "/services/customer-support", description: "Support your customers love, at any scale." },
      { label: "Sales Outsourcing", href: "/services/sales-outsourcing", description: "A dedicated sales engine, without the overhead." },
      { label: "Lead Generation", href: "/services/lead-generation", description: "Qualified opportunities, delivered to your pipeline." },
      { label: "Appointment Setting", href: "/services/appointment-setting", description: "Fill your calendar with the right conversations." },
    ],
  },
  {
    label: "Growth & Creative",
    href: "/services/digital-marketing",
    items: [
      { label: "Digital Marketing", href: "/services/digital-marketing", description: "Full-funnel marketing that compounds." },
      { label: "SEO", href: "/services/seo", description: "Organic visibility that lasts." },
      { label: "Branding & Creative", href: "/services/branding", description: "A brand people remember." },
      { label: "Business Process Outsourcing", href: "/services/bpo", description: "Reliable back-office operations, scaled on demand." },
    ],
  },
];
