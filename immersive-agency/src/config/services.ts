export type ServiceCategory =
  | "Performance Marketing"
  | "Web & Technology"
  | "AI & Automation"
  | "Call Center & Sales"
  | "Growth & Creative"
  | "Business Outsourcing";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  flagship?: boolean;
  tagline: string;
  description: string;
  heroStatement: string;
  outcomes: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
  related: string[]; // slugs
  cta: string;
  accent: string;
};

export const serviceCategories: { name: ServiceCategory; description: string; href: string }[] = [
  {
    name: "Performance Marketing",
    description: "Google Ads and paid media built to capture demand, generate qualified leads, and scale revenue.",
    href: "/services/google-ads-management",
  },
  {
    name: "Web & Technology",
    description: "High-performance websites, platforms, and software engineered for growth.",
    href: "/services/web-development",
  },
  {
    name: "AI & Automation",
    description: "Intelligent systems that automate workflows, conversations, and operations.",
    href: "/services/ai-automation",
  },
  {
    name: "Call Center & Sales",
    description: "Customer experience and sales teams that represent your brand and grow your pipeline.",
    href: "/services/call-center-services",
  },
  {
    name: "Growth & Creative",
    description: "Brand, content, and marketing that build visibility and trust.",
    href: "/services/digital-marketing",
  },
  {
    name: "Business Outsourcing",
    description: "Reliable back-office operations that free your team to focus on what matters.",
    href: "/services/bpo",
  },
];

export const services: Service[] = [
  {
    slug: "google-ads-management",
    name: "Google Ads Management",
    shortName: "Google Ads",
    category: "Performance Marketing",
    flagship: true,
    tagline: "Turn every click into an opportunity.",
    description:
      "We plan, build, and optimize Google Ads campaigns that put your business in front of the right people at the exact moment they're ready to act. From search intent to conversion tracking, every detail is engineered for measurable growth.",
    heroStatement: "Smarter advertising. Better leads. Real growth.",
    outcomes: [
      "Qualified leads from high-intent searches",
      "Lower wasted ad spend through precise targeting",
      "Transparent performance you can actually measure",
      "A scalable acquisition system, not just campaigns",
    ],
    deliverables: [
      "Account & conversion audit",
      "Keyword research & search intent mapping",
      "Campaign architecture & setup",
      "Ad copywriting & creative direction",
      "Landing page recommendations",
      "GA4 & Google Tag Manager tracking",
      "Bid strategy & budget management",
      "Ongoing optimization & reporting",
    ],
    process: [
      { title: "Discover", description: "We learn your business, margins, customers, and goals to define what a qualified lead really means." },
      { title: "Architect", description: "We map search intent, structure campaigns, and build a tracking foundation that measures what matters." },
      { title: "Launch", description: "Campaigns go live with purposeful messaging, clean structure, and conversion tracking in place." },
      { title: "Optimize", description: "We test, refine, and scale — turning data into better decisions and better returns." },
    ],
    faqs: [
      { q: "What types of Google Ads campaigns do you manage?", a: "We manage Search, Display, YouTube, Shopping, Performance Max, and Remarketing campaigns. The right mix depends on your goals, audience, and offer." },
      { q: "How do you measure success?", a: "We define success around your business goals — qualified leads, cost per acquisition, conversion rate, and revenue signals. We set up conversion tracking so performance is visible, not guessed." },
      { q: "Do you work with existing Google Ads accounts?", a: "Yes. We can audit and restructure an existing account, or build a new one from the ground up depending on what will perform best." },
      { q: "Will I own my ad account and data?", a: "Absolutely. Your account, data, and tracking belong to you. We believe in transparent partnerships." },
      { q: "How quickly can we get started?", a: "After an initial consultation and access to the right assets, we can move from strategy to launch efficiently. Timelines depend on scope and tracking setup." },
    ],
    related: ["conversion-rate-optimization", "analytics-tracking", "landing-pages", "seo"],
    cta: "Get a Google Ads Strategy",
    accent: "#4285F4",
  },
  {
    slug: "ppc-management",
    name: "PPC & Paid Media Management",
    shortName: "PPC Management",
    category: "Performance Marketing",
    tagline: "Paid media with purpose.",
    description:
      "We manage paid campaigns across platforms with a single focus: profitable growth. Every impression, click, and conversion is part of a measured system.",
    heroStatement: "Every ad dollar, accountable.",
    outcomes: ["Cross-channel acquisition strategy", "Clear performance reporting", "Creative and audience testing", "Scalable paid growth"],
    deliverables: ["Channel strategy", "Campaign setup", "Ad creative direction", "Audience targeting", "Conversion tracking", "Monthly optimization"],
    process: [
      { title: "Audit", description: "Understand where you are and where the opportunity is." },
      { title: "Build", description: "Structure campaigns for clarity and control." },
      { title: "Scale", description: "Optimize and grow what works." },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "We manage Google Ads, Meta Ads, and other paid channels based on where your audience is and what your goals require." },
      { q: "Do you handle ad creative?", a: "Yes. We provide creative direction and ad copy, and can collaborate with your team or our creative team for production." },
    ],
    related: ["google-ads-management", "meta-ads", "conversion-rate-optimization"],
    cta: "Plan My Paid Media",
    accent: "#6C8CFF",
  },
  {
    slug: "meta-ads",
    name: "Meta Ads Management",
    shortName: "Meta Ads",
    category: "Performance Marketing",
    tagline: "Stop the scroll. Start the conversation.",
    description:
      "We create and manage Meta advertising campaigns that reach the right audience with the right message — turning attention into leads and customers.",
    heroStatement: "Social advertising that performs.",
    outcomes: ["Audience-driven creative strategy", "Full-funnel campaign structure", "Lead generation & retargeting", "Measurable performance"],
    deliverables: ["Audience research", "Campaign strategy", "Ad creative & copy", "Pixel & conversion setup", "Testing & optimization", "Reporting"],
    process: [
      { title: "Understand", description: "Define your audience, offer, and funnel." },
      { title: "Create", description: "Build campaigns and creative that resonate." },
      { title: "Optimize", description: "Test, learn, and scale winners." },
    ],
    faqs: [
      { q: "Do Meta Ads work for B2B?", a: "They can, when the offer, targeting, and creative are aligned. We evaluate fit based on your audience and sales cycle." },
      { q: "Do you set up the Meta Pixel?", a: "Yes. Proper tracking is part of a healthy campaign foundation." },
    ],
    related: ["google-ads-management", "lead-generation", "conversion-rate-optimization"],
    cta: "Launch Meta Ads",
    accent: "#6C8EF5",
  },
  {
    slug: "conversion-rate-optimization",
    name: "Conversion Rate Optimization",
    shortName: "CRO",
    category: "Performance Marketing",
    tagline: "More value from the traffic you already have.",
    description:
      "We analyze how visitors behave and optimize your pages to turn more clicks into leads, sign-ups, and customers.",
    heroStatement: "Make every visit count.",
    outcomes: ["Higher conversion rates", "Better landing page performance", "Reduced cost per lead", "Clear user journey insights"],
    deliverables: ["Funnel audit", "UX & messaging review", "A/B test roadmap", "Landing page optimization", "Form & CTA improvements", "Performance reporting"],
    process: [
      { title: "Analyze", description: "Find where visitors drop off and why." },
      { title: "Hypothesize", description: "Identify the highest-impact improvements." },
      { title: "Optimize", description: "Implement, test, and measure." },
    ],
    faqs: [
      { q: "Do I need a lot of traffic for CRO?", a: "CRO is valuable at many traffic levels. Even with modest traffic, UX and messaging improvements can make a meaningful difference." },
      { q: "Does CRO work with Google Ads?", a: "Absolutely. CRO and Google Ads work best together — ads bring the right traffic, CRO turns it into results." },
    ],
    related: ["google-ads-management", "analytics-tracking", "web-development"],
    cta: "Improve My Conversions",
    accent: "#D7FF3A",
  },
  {
    slug: "analytics-tracking",
    name: "Analytics & Conversion Tracking",
    shortName: "Analytics & Tracking",
    category: "Performance Marketing",
    tagline: "If you can't measure it, you can't scale it.",
    description:
      "We set up clean, reliable tracking so you know exactly where leads come from and what drives growth. GA4, GTM, and conversion tracking — done right.",
    heroStatement: "Decisions backed by data.",
    outcomes: ["Accurate conversion tracking", "GA4 & GTM setup", "Clear attribution", "Confidence in your numbers"],
    deliverables: ["Tracking audit", "GA4 configuration", "GTM implementation", "Conversion event setup", "Call & form tracking", "Reporting dashboards"],
    process: [
      { title: "Audit", description: "Review your current tracking and data gaps." },
      { title: "Implement", description: "Configure reliable tracking across your funnel." },
      { title: "Verify", description: "Test, validate, and document everything." },
    ],
    faqs: [
      { q: "Do you work with GA4?", a: "Yes. We handle GA4 setup, event configuration, and conversion tracking." },
      { q: "Can you track phone calls and form leads?", a: "Yes. We can configure tracking for forms, calls, and other key conversion actions based on your setup." },
    ],
    related: ["google-ads-management", "conversion-rate-optimization", "web-development"],
    cta: "Fix My Tracking",
    accent: "#F2A900",
  },
  {
    slug: "web-development",
    name: "Web Development",
    shortName: "Web Development",
    category: "Web & Technology",
    tagline: "Websites built to perform.",
    description:
      "We design and build fast, beautiful, conversion-focused websites that make a powerful first impression and turn visitors into customers.",
    heroStatement: "Your website should work as hard as you do.",
    outcomes: ["A premium digital presence", "Fast, responsive performance", "Conversion-focused structure", "A foundation built to scale"],
    deliverables: ["Custom design & development", "Responsive layouts", "CMS integration", "SEO foundations", "Performance optimization", "Analytics setup"],
    process: [
      { title: "Discover", description: "Understand your brand, audience, and goals." },
      { title: "Design", description: "Craft a visual experience that feels unmistakably yours." },
      { title: "Build", description: "Develop with clean code and performance in mind." },
      { title: "Launch", description: "Test, refine, and go live with confidence." },
    ],
    faqs: [
      { q: "What types of websites do you build?", a: "We build business websites, landing pages, e-commerce stores, corporate sites, portfolios, and custom web platforms." },
      { q: "Will my website be mobile-friendly?", a: "Yes. Every website we build is fully responsive and tested across devices." },
      { q: "Can you redesign my existing website?", a: "Yes. We can redesign and rebuild existing websites to improve performance, clarity, and conversions." },
    ],
    related: ["ecommerce-development", "ui-ux-design", "seo", "google-ads-management"],
    cta: "Start a Web Project",
    accent: "#D7FF3A",
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    shortName: "E-commerce",
    category: "Web & Technology",
    tagline: "Stores designed to sell.",
    description:
      "We build e-commerce experiences that make buying effortless — from product discovery to checkout, every detail is crafted for conversion.",
    heroStatement: "Commerce, beautifully engineered.",
    outcomes: ["Smooth shopping experiences", "Conversion-optimized storefronts", "Scalable product architecture", "Integrated payments & operations"],
    deliverables: ["Store design & development", "Product & collection setup", "Checkout optimization", "Payment integration", "Mobile optimization", "Analytics & tracking"],
    process: [
      { title: "Plan", description: "Map your catalog, customers, and buying journey." },
      { title: "Design", description: "Create a storefront that builds trust and desire." },
      { title: "Build", description: "Develop a fast, reliable shopping experience." },
      { title: "Grow", description: "Optimize for conversions and scale." },
    ],
    faqs: [
      { q: "Which platforms do you work with?", a: "We work with Shopify, WordPress/WooCommerce, and custom solutions depending on your needs." },
      { q: "Can you help with conversion optimization?", a: "Yes. We design stores with conversion in mind and can optimize existing stores too." },
    ],
    related: ["web-development", "google-ads-management", "seo"],
    cta: "Build My Store",
    accent: "#6C8CFF",
  },
  {
    slug: "web-applications",
    name: "Web Application Development",
    shortName: "Web Apps",
    category: "Web & Technology",
    tagline: "Custom platforms that power your business.",
    description:
      "We build web applications tailored to your workflows — from internal tools to customer-facing platforms.",
    heroStatement: "Software that fits the way you work.",
    outcomes: ["Custom-fit functionality", "Scalable architecture", "Streamlined operations", "Secure, reliable systems"],
    deliverables: ["Product planning", "UI/UX design", "Frontend & backend development", "API integrations", "Testing & QA", "Deployment & support"],
    process: [
      { title: "Define", description: "Clarify the problem and the right solution." },
      { title: "Design", description: "Map user flows and interfaces." },
      { title: "Build", description: "Develop in iterative, testable stages." },
      { title: "Evolve", description: "Launch, learn, and improve." },
    ],
    faqs: [
      { q: "Can you build a custom platform for our business?", a: "Yes. We design and develop custom web applications based on your specific requirements." },
      { q: "Do you provide ongoing support?", a: "Yes. We can provide maintenance and ongoing development after launch." },
    ],
    related: ["software-development", "ui-ux-design", "ai-automation"],
    cta: "Discuss My Platform",
    accent: "#A8C5FF",
  },
  {
    slug: "software-development",
    name: "Custom Software Development",
    shortName: "Software Development",
    category: "Web & Technology",
    tagline: "Built for your business. Ready for scale.",
    description:
      "We design and develop custom software that solves real business problems — reliable, scalable, and built around how you operate.",
    heroStatement: "Technology shaped around your ambition.",
    outcomes: ["Tailored solutions", "Operational efficiency", "Scalable systems", "Long-term technical foundation"],
    deliverables: ["Technical discovery", "Architecture design", "Custom development", "Integrations", "QA & testing", "Documentation"],
    process: [
      { title: "Discover", description: "Understand the problem deeply." },
      { title: "Architect", description: "Design the right technical foundation." },
      { title: "Build", description: "Develop with quality and clarity." },
      { title: "Support", description: "Launch and iterate with confidence." },
    ],
    faqs: [
      { q: "What kind of software do you build?", a: "We build custom business software, SaaS products, internal tools, APIs, and integrations." },
      { q: "How do you handle project scope?", a: "We start with discovery to define scope, priorities, and a practical roadmap." },
    ],
    related: ["web-applications", "mobile-app-development", "ai-automation"],
    cta: "Build Custom Software",
    accent: "#D7FF3A",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    shortName: "Mobile Apps",
    category: "Web & Technology",
    tagline: "Powerful apps. Effortless experiences.",
    description:
      "We design and build mobile applications that feel natural, perform beautifully, and keep users coming back.",
    heroStatement: "Your product, in every pocket.",
    outcomes: ["Native-quality experiences", "Intuitive mobile UX", "Scalable app architecture", "Cross-device consistency"],
    deliverables: ["Product strategy", "UI/UX design", "iOS & Android development", "API integration", "Testing", "Launch support"],
    process: [
      { title: "Shape", description: "Define the product and user journey." },
      { title: "Design", description: "Craft an interface people love to use." },
      { title: "Build", description: "Develop, test, and refine." },
      { title: "Launch", description: "Ship with confidence and iterate." },
    ],
    faqs: [
      { q: "Do you build for iOS and Android?", a: "Yes. We can build for both platforms based on your product goals and audience." },
      { q: "Can you help with an MVP?", a: "Yes. We can scope and build a focused MVP to validate your idea efficiently." },
    ],
    related: ["software-development", "ui-ux-design", "web-applications"],
    cta: "Build My App",
    accent: "#6C8CFF",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    shortName: "UI/UX Design",
    category: "Web & Technology",
    tagline: "Design that feels inevitable.",
    description:
      "We design digital experiences that are clear, beautiful, and built around how people actually think and behave.",
    heroStatement: "Clarity is the ultimate sophistication.",
    outcomes: ["Intuitive user journeys", "Premium visual identity", "Higher engagement", "Design systems that scale"],
    deliverables: ["UX research & audit", "User flows & wireframes", "Interface design", "Design systems", "Prototypes", "Handoff documentation"],
    process: [
      { title: "Understand", description: "Learn your users and business goals." },
      { title: "Structure", description: "Map journeys and information architecture." },
      { title: "Design", description: "Craft interfaces with purpose and polish." },
      { title: "Refine", description: "Test, iterate, and perfect." },
    ],
    faqs: [
      { q: "Do you redesign existing products?", a: "Yes. We can audit and redesign existing websites or products to improve usability and conversion." },
      { q: "Do you create design systems?", a: "Yes. We build reusable design systems that keep products consistent as they grow." },
    ],
    related: ["web-development", "mobile-app-development", "branding"],
    cta: "Improve My Design",
    accent: "#F2C6A6",
  },
  {
    slug: "ai-automation",
    name: "AI & Business Automation",
    shortName: "AI Automation",
    category: "AI & Automation",
    tagline: "Let intelligent systems do the heavy lifting.",
    description:
      "We design AI-powered workflows that automate repetitive work, connect your tools, and help your business move faster with fewer manual steps.",
    heroStatement: "Work smarter. Scale faster.",
    outcomes: ["Automated repetitive processes", "Faster response times", "Connected business systems", "More time for high-value work"],
    deliverables: ["Automation audit", "Workflow design", "AI chatbot/agent setup", "CRM & tool integrations", "Lead qualification flows", "Monitoring & optimization"],
    process: [
      { title: "Map", description: "Identify bottlenecks and automation opportunities." },
      { title: "Design", description: "Plan workflows that connect people, tools, and data." },
      { title: "Build", description: "Implement automations and AI systems." },
      { title: "Optimize", description: "Monitor, refine, and expand." },
    ],
    faqs: [
      { q: "What can be automated in my business?", a: "Common examples include lead qualification, follow-ups, appointment scheduling, support routing, data entry, reporting, and CRM workflows." },
      { q: "Do you build custom AI chatbots?", a: "Yes. We build chatbots and AI assistants tailored to your business processes and customer needs." },
      { q: "Will automation replace my team?", a: "Automation is best used to handle repetitive tasks so your team can focus on higher-value work and better customer interactions." },
    ],
    related: ["ai-chatbots", "workflow-automation", "call-center-services"],
    cta: "Automate My Business",
    accent: "#6C8CFF",
  },
  {
    slug: "ai-chatbots",
    name: "AI Chatbots & Voice Agents",
    shortName: "AI Chatbots",
    category: "AI & Automation",
    tagline: "Conversations that never sleep.",
    description:
      "We build AI chatbots and voice agents that answer questions, qualify leads, and support customers — with a natural, on-brand experience.",
    heroStatement: "Always on. Always helpful.",
    outcomes: ["Instant customer responses", "Automated lead qualification", "Reduced support load", "Consistent service quality"],
    deliverables: ["Conversation design", "Chatbot/voice agent build", "Knowledge base integration", "CRM handoff", "Escalation flows", "Performance tuning"],
    process: [
      { title: "Design", description: "Define conversation goals and tone." },
      { title: "Build", description: "Create the agent and connect your systems." },
      { title: "Train", description: "Refine responses and edge cases." },
      { title: "Improve", description: "Monitor and optimize over time." },
    ],
    faqs: [
      { q: "Can the chatbot hand off to a human?", a: "Yes. We design smooth handoff flows so complex conversations reach the right person." },
      { q: "What channels are supported?", a: "This depends on your stack. We can design solutions for web chat, messaging channels, and voice workflows where appropriate." },
    ],
    related: ["ai-automation", "customer-support", "lead-generation"],
    cta: "Build an AI Agent",
    accent: "#D7FF3A",
  },
  {
    slug: "workflow-automation",
    name: "CRM & Workflow Automation",
    shortName: "Workflow Automation",
    category: "AI & Automation",
    tagline: "Your tools, finally working together.",
    description:
      "We connect your CRM, marketing, and operations tools into automated workflows that eliminate manual work and keep data moving.",
    heroStatement: "No more busywork.",
    outcomes: ["Connected systems", "Fewer manual tasks", "Cleaner data flow", "Faster operations"],
    deliverables: ["Workflow audit", "CRM automation", "Integrations", "Lead routing", "Notifications & reporting", "Documentation"],
    process: [
      { title: "Audit", description: "Map your current tools and process gaps." },
      { title: "Connect", description: "Integrate systems and automate handoffs." },
      { title: "Streamline", description: "Remove friction and manual steps." },
    ],
    faqs: [
      { q: "Which CRMs do you work with?", a: "We work with a range of CRMs and business tools. The best setup depends on your current stack and requirements." },
      { q: "Can you automate lead follow-up?", a: "Yes. Automated follow-ups and lead routing are common and high-impact workflows." },
    ],
    related: ["ai-automation", "lead-generation", "sales-outsourcing"],
    cta: "Streamline My Workflows",
    accent: "#A8C5FF",
  },
  {
    slug: "call-center-services",
    name: "Call Center Services",
    shortName: "Call Center",
    category: "Call Center & Sales",
    tagline: "Every conversation, handled with care.",
    description:
      "We provide professional inbound and outbound call center services that represent your brand with clarity, empathy, and consistency.",
    heroStatement: "Human support. Built to scale.",
    outcomes: ["Professional customer conversations", "Scalable support capacity", "Consistent brand experience", "Operational flexibility"],
    deliverables: ["Inbound & outbound calling", "Dedicated or shared teams", "Script & process development", "QA & reporting", "CRM updates", "Multichannel support options"],
    process: [
      { title: "Understand", description: "Learn your brand, customers, and goals." },
      { title: "Onboard", description: "Train agents on your processes and voice." },
      { title: "Operate", description: "Handle conversations with quality and care." },
      { title: "Improve", description: "Review performance and optimize continuously." },
    ],
    faqs: [
      { q: "Do you offer inbound and outbound services?", a: "Yes. We support both inbound customer inquiries and outbound campaigns, depending on your needs." },
      { q: "Can you provide a dedicated team?", a: "Yes. We offer flexible engagement models, including dedicated team options based on your requirements." },
      { q: "How do you maintain quality?", a: "We use structured onboarding, scripts, QA reviews, and reporting to maintain consistent service quality." },
    ],
    related: ["customer-support", "sales-outsourcing", "appointment-setting"],
    cta: "Explore Call Center Solutions",
    accent: "#F2C6A6",
  },
  {
    slug: "customer-support",
    name: "Customer Support Outsourcing",
    shortName: "Customer Support",
    category: "Call Center & Sales",
    tagline: "Support your customers love.",
    description:
      "We handle customer support across channels so your customers get fast, helpful, and human responses — every time.",
    heroStatement: "Great support builds great brands.",
    outcomes: ["Faster response times", "Happier customers", "Reduced internal workload", "Consistent support quality"],
    deliverables: ["Live chat support", "Email support", "Helpdesk management", "Order & inquiry handling", "Escalation workflows", "Support reporting"],
    process: [
      { title: "Onboard", description: "Learn your products, policies, and tone." },
      { title: "Support", description: "Respond to customers with speed and care." },
      { title: "Resolve", description: "Solve issues and escalate when needed." },
      { title: "Refine", description: "Use insights to improve the experience." },
    ],
    faqs: [
      { q: "What channels do you support?", a: "We can support phone, live chat, email, and helpdesk workflows depending on your setup and needs." },
      { q: "Can support scale during busy periods?", a: "Yes. Our outsourcing model is designed to flex with your demand." },
    ],
    related: ["call-center-services", "ai-chatbots", "bpo"],
    cta: "Outsource Customer Support",
    accent: "#6C8CFF",
  },
  {
    slug: "sales-outsourcing",
    name: "Sales Outsourcing",
    shortName: "Sales Outsourcing",
    category: "Call Center & Sales",
    tagline: "A sales engine, without the overhead.",
    description:
      "We build and run outbound and inbound sales operations that generate opportunities, qualify prospects, and help your business close more deals.",
    heroStatement: "Turn conversations into revenue.",
    outcomes: ["More qualified opportunities", "Consistent sales outreach", "Lower hiring overhead", "A scalable sales pipeline"],
    deliverables: ["SDR/BDR support", "Cold & warm outreach", "Lead qualification", "CRM management", "Appointment setting", "Sales reporting"],
    process: [
      { title: "Define", description: "Clarify your ideal customer and offer." },
      { title: "Build", description: "Create scripts, lists, and outreach workflows." },
      { title: "Engage", description: "Start meaningful sales conversations." },
      { title: "Optimize", description: "Refine messaging and improve conversion." },
    ],
    faqs: [
      { q: "Is this B2B or B2C?", a: "We can support both, depending on your offer, market, and sales process." },
      { q: "Do you handle CRM updates?", a: "Yes. We can work within your CRM to keep pipeline data clean and up to date." },
    ],
    related: ["lead-generation", "appointment-setting", "call-center-services"],
    cta: "Build My Sales Team",
    accent: "#D7FF3A",
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    shortName: "Lead Generation",
    category: "Call Center & Sales",
    tagline: "Fill your pipeline with real opportunities.",
    description:
      "We combine targeted outreach and smart systems to generate qualified leads that match your ideal customer profile.",
    heroStatement: "Better leads. Better conversations.",
    outcomes: ["Qualified lead flow", "Targeted prospecting", "Better pipeline visibility", "More sales-ready conversations"],
    deliverables: ["ICP & targeting", "Outbound campaigns", "Lead qualification", "Follow-up workflows", "CRM integration", "Performance reporting"],
    process: [
      { title: "Target", description: "Define who you want to reach." },
      { title: "Reach", description: "Run focused outreach campaigns." },
      { title: "Qualify", description: "Filter for fit and intent." },
      { title: "Deliver", description: "Hand off sales-ready opportunities." },
    ],
    faqs: [
      { q: "What makes a lead 'qualified'?", a: "We define qualification criteria with you — based on fit, intent, budget, timing, or any factors that matter to your sales process." },
      { q: "Do you only do cold calling?", a: "No. We can combine calling, follow-ups, and other outreach methods depending on your market." },
    ],
    related: ["sales-outsourcing", "google-ads-management", "appointment-setting"],
    cta: "Generate More Leads",
    accent: "#F2A900",
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    shortName: "Appointment Setting",
    category: "Call Center & Sales",
    tagline: "Your calendar, filled with the right people.",
    description:
      "We qualify prospects and book appointments directly into your calendar so your team can focus on closing.",
    heroStatement: "More meetings that matter.",
    outcomes: ["Qualified appointments", "Less time chasing prospects", "Better sales focus", "Consistent booking flow"],
    deliverables: ["Prospect outreach", "Qualification scripts", "Calendar booking", "Reminders & follow-ups", "CRM updates", "Reporting"],
    process: [
      { title: "Qualify", description: "Confirm fit and interest." },
      { title: "Book", description: "Schedule meetings at the right time." },
      { title: "Confirm", description: "Reduce no-shows with follow-ups." },
    ],
    faqs: [
      { q: "Can you book directly into our calendar?", a: "Yes. We can work with your scheduling tools and CRM to book appointments smoothly." },
      { q: "How do you reduce no-shows?", a: "We use confirmation messages and reminders as part of the booking workflow." },
    ],
    related: ["lead-generation", "sales-outsourcing", "call-center-services"],
    cta: "Book More Appointments",
    accent: "#F2C6A6",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    shortName: "Digital Marketing",
    category: "Growth & Creative",
    tagline: "Marketing that compounds.",
    description:
      "We build digital marketing strategies that connect brand, content, and performance — so your growth doesn't depend on guesswork.",
    heroStatement: "Be seen. Be chosen.",
    outcomes: ["Stronger online presence", "Consistent brand messaging", "Multi-channel growth", "Measurable marketing performance"],
    deliverables: ["Marketing strategy", "Content planning", "Campaign management", "Social media management", "Email marketing", "Performance reporting"],
    process: [
      { title: "Strategize", description: "Define goals, audience, and channels." },
      { title: "Create", description: "Build content and campaigns that connect." },
      { title: "Grow", description: "Measure, learn, and scale." },
    ],
    faqs: [
      { q: "Do you handle social media?", a: "Yes. We offer social media management and content creation as part of our marketing services." },
      { q: "Can you work with our existing team?", a: "Yes. We can collaborate with in-house teams or act as your full marketing partner." },
    ],
    related: ["seo", "google-ads-management", "branding"],
    cta: "Grow My Brand",
    accent: "#D7FF3A",
  },
  {
    slug: "seo",
    name: "Search Engine Optimization",
    shortName: "SEO",
    category: "Growth & Creative",
    tagline: "Visibility that lasts.",
    description:
      "We improve your search presence with technical SEO, content strategy, and on-page optimization that brings the right people to your business.",
    heroStatement: "Be found when it matters.",
    outcomes: ["Stronger organic visibility", "Better search rankings over time", "High-intent organic traffic", "A healthier website"],
    deliverables: ["SEO audit", "Technical SEO", "On-page optimization", "Content strategy", "Local SEO", "Reporting"],
    process: [
      { title: "Audit", description: "Find technical and content opportunities." },
      { title: "Optimize", description: "Improve site structure, content, and signals." },
      { title: "Grow", description: "Build authority and monitor performance." },
    ],
    faqs: [
      { q: "How long does SEO take?", a: "SEO is a long-term strategy. Timelines depend on your market, competition, and website condition, but the goal is sustainable growth." },
      { q: "Do you do local SEO?", a: "Yes. We help businesses improve visibility in local search results." },
    ],
    related: ["google-ads-management", "web-development", "digital-marketing"],
    cta: "Improve My SEO",
    accent: "#34A853",
  },
  {
    slug: "branding",
    name: "Branding & Creative",
    shortName: "Branding",
    category: "Growth & Creative",
    tagline: "A brand people remember.",
    description:
      "We craft brand identities and creative assets that give your business a clear voice, a distinct look, and a lasting impression.",
    heroStatement: "Make your brand unmistakable.",
    outcomes: ["A distinctive brand identity", "Consistent visual language", "Stronger brand recognition", "Creative that converts"],
    deliverables: ["Brand strategy", "Logo & identity", "Brand guidelines", "Marketing creatives", "Social media assets", "Presentation design"],
    process: [
      { title: "Discover", description: "Understand your story, audience, and position." },
      { title: "Define", description: "Shape the brand strategy and voice." },
      { title: "Design", description: "Create a visual identity that stands out." },
    ],
    faqs: [
      { q: "Do you do logo design only?", a: "We can, but we also offer full brand identity systems for businesses that need a complete foundation." },
      { q: "Can you create social media creatives?", a: "Yes. We design ongoing creative assets for social and marketing campaigns." },
    ],
    related: ["digital-marketing", "ui-ux-design", "web-development"],
    cta: "Build My Brand",
    accent: "#F2C6A6",
  },
  {
    slug: "bpo",
    name: "Business Process Outsourcing",
    shortName: "BPO",
    category: "Business Outsourcing",
    tagline: "Your operations, handled.",
    description:
      "We take care of back-office and operational tasks so your team can focus on strategy, customers, and growth.",
    heroStatement: "Focus on growth. We'll handle the rest.",
    outcomes: ["Reduced operational burden", "Flexible support capacity", "Reliable process execution", "More time for core business"],
    deliverables: ["Virtual assistance", "Data entry & management", "Back-office operations", "Order & document processing", "Research & admin support", "Dedicated support options"],
    process: [
      { title: "Assess", description: "Identify tasks and processes to outsource." },
      { title: "Onboard", description: "Set up workflows, tools, and training." },
      { title: "Run", description: "Execute with consistency and clarity." },
      { title: "Optimize", description: "Improve efficiency over time." },
    ],
    faqs: [
      { q: "What tasks can be outsourced?", a: "Common tasks include admin support, data entry, research, order processing, scheduling, and other back-office operations." },
      { q: "Is outsourcing only for large companies?", a: "No. Outsourcing can help startups and small businesses gain capacity without the overhead of hiring full-time staff." },
    ],
    related: ["customer-support", "call-center-services", "workflow-automation"],
    cta: "Outsource Operations",
    accent: "#A8C5FF",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getServicesByCategory = (category: ServiceCategory) => services.filter((s) => s.category === category);
export const flagshipService = services.find((s) => s.flagship)!;
