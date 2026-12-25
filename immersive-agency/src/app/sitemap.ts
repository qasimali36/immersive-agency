import type { MetadataRoute } from "next";
import { company } from "@/config/company";
import { services } from "@/config/services";
import { caseStudies } from "@/content/case-studies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = company.seo.siteUrl;
  const now = new Date();
  const staticRoutes = [
    "",
    "/services",
    "/services/google-ads-management",
    "/work",
    "/about",
    "/industries",
    "/insights",
    "/contact",
    "/careers",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route.includes("google-ads") ? 0.9 : 0.7,
  }));

  const serviceRoutes = services
    .filter((s) => s.slug !== "google-ads-management")
    .map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const caseRoutes = caseStudies.map((c) => ({
    url: `${base}/work/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseRoutes];
}
