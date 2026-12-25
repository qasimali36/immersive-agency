import type { Metadata } from "next";
import { WorkPage } from "@/components/pages/WorkPage";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work and sample concept projects from Avidon across Google Ads, web, automation, and customer experience.",
};

export default function Page() {
  return <WorkPage />;
}
