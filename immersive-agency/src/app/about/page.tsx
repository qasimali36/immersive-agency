import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "Avidon is a performance marketing and digital solutions partner built to help businesses grow with clarity, craft, and measurable impact.",
};

export default function Page() {
  return <AboutPage />;
}
