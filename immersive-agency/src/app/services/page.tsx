import type { Metadata } from "next";
import { ServicesIndexPage } from "@/components/pages/ServicesIndexPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Avidon's services: Google Ads management, web development, AI automation, call center services, sales outsourcing, and more.",
};

export default function Page() {
  return <ServicesIndexPage />;
}
