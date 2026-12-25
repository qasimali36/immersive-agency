import type { Metadata } from "next";
import { IndustriesPage } from "@/components/pages/IndustriesPage";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Avidon serves businesses across e-commerce, healthcare, real estate, SaaS, professional services, and more.",
};

export default function Page() {
  return <IndustriesPage />;
}
