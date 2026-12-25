import { NextResponse } from "next/server";
import { isAdminAuthed } from "@/lib/adminAuth";
import { createTestimonial, getTestimonials } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const testimonials = await getTestimonials();
  return NextResponse.json({ testimonials });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const testimonial = await createTestimonial({
    name: String(body.name || "Anonymous"),
    role: String(body.role || ""),
    company: String(body.company || ""),
    industry: String(body.industry || ""),
    quote: String(body.quote || ""),
    rating: Math.max(1, Math.min(5, Number(body.rating || 5))),
    avatarUrl: String(body.avatarUrl || ""),
    serviceSlug: String(body.serviceSlug || ""),
    featured: !!body.featured,
    published: body.published !== false,
    isSample: !!body.isSample,
    sortOrder: Number(body.sortOrder || 0),
  });
  return NextResponse.json({ ok: true, testimonial });
}
