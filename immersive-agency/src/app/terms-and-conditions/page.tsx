import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function Page() {
  return <LegalPage title="Terms and Conditions" />;
}
