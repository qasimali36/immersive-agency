import type { Metadata } from "next";
import { services } from "@/config/services";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Avidon to discuss Google Ads, digital growth, web development, or outsourcing. Book a free consultation and get a clear next step.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { service } = await searchParams;
  const requested = Array.isArray(service) ? service[0] : service;
  const sourceService = services.some((s) => s.slug === requested) ? requested : undefined;

  return <ContactPage sourceService={sourceService} />;
}
