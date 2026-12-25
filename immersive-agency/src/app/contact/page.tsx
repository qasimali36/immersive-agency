import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Avidon to discuss Google Ads, digital growth, web development, or outsourcing. Book a free consultation and get a clear next step.",
};

export default function Page() {
  return <ContactPage />;
}
