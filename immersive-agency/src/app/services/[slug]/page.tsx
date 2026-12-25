import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService } from "@/config/services";
import { ServicePage } from "@/components/pages/ServicePage";

export function generateStaticParams() {
  return services.filter((s) => s.slug !== "google-ads-management").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} | Avidon`, description: s.description, url: `/services/${s.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "google-ads-management") return notFound();
  const service = getService(slug);
  if (!service) return notFound();
  return <ServicePage service={service} />;
}
