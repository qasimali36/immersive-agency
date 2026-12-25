import type { Metadata } from "next";
import { GoogleAdsPage } from "@/components/pages/GoogleAdsPage";

export const metadata: Metadata = {
  title: "Google Ads Management",
  description:
    "Turn clicks into qualified leads. Avidon builds and manages Google Ads campaigns engineered for measurable growth — from search intent to conversion tracking.",
  alternates: { canonical: "/services/google-ads-management" },
  openGraph: {
    title: "Google Ads Management | Avidon",
    description:
      "Performance-focused Google Ads management: Search, Display, YouTube, Shopping, Performance Max, tracking, and conversion optimization.",
    url: "/services/google-ads-management",
  },
};

export default function Page() {
  return <GoogleAdsPage />;
}
