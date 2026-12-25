import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/CareersPage";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career at Avidon. We're always looking for sharp, curious people who care about great work.",
};

export default function Page() {
  return <CareersPage />;
}
