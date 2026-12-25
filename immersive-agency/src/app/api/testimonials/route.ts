import { NextResponse } from "next/server";
import { createTestimonial, getTestimonials } from "@/lib/store";
import { services } from "@/config/services";

export async function GET() {
  const testimonials = await getTestimonials({ publishedOnly: true });
  return NextResponse.json({ testimonials });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name || "").trim().slice(0, 80);
  const role = String(body.role || "").trim().slice(0, 80);
  const company = String(body.company || "").trim().slice(0, 100);
  const industry = String(body.industry || "").trim().slice(0, 80);
  const quote = String(body.quote || "").trim().slice(0, 1200);
  const rawService = String(body.serviceSlug || "").trim();
  const serviceSlug = services.some((s) => s.slug === rawService) ? rawService : "";
  const rating = Math.max(1, Math.min(5, Math.round(Number(body.rating || 5))));

  if (name.length < 2) {
    return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  }
  if (quote.length < 24) {
    return NextResponse.json({ error: "Please share a little more detail (at least 24 characters)." }, { status: 400 });
  }

  const testimonial = await createTestimonial({
    name,
    role,
    company,
    industry,
    quote,
    rating,
    avatarUrl: "",
    serviceSlug,
    featured: false,
    published: false,
    isSample: false,
    sortOrder: 99,
  });
  return NextResponse.json(
    { ok: true, testimonial, message: "Thanks for sharing. Your review is queued for approval." },
    { status: 201 },
  );
}
