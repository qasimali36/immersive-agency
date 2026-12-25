import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <LegalPage title="Privacy Policy" />;
}
