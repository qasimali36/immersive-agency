import type { Metadata } from "next";
import { InsightsPage } from "@/components/pages/InsightsPage";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on Google Ads, performance marketing, design, technology, and business growth from Avidon.",
};

export default function Page() {
  return <InsightsPage />;
}
