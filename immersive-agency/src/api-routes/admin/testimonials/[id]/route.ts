import { NextResponse } from "next/server";
import { isAdminAuthed } from "@/lib/adminAuth";
import { deleteTestimonial, updateTestimonial } from "@/lib/store";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const patch: Record<string, unknown> = {};
  for (const k of ["name", "role", "company", "industry", "quote", "avatarUrl", "serviceSlug"]) {
    if (typeof body[k] === "string") patch[k] = body[k];
  }
  if (body.rating != null) patch.rating = Math.max(1, Math.min(5, Number(body.rating)));
  if (body.featured != null) patch.featured = !!body.featured;
  if (body.published != null) patch.published = !!body.published;
  if (body.isSample != null) patch.isSample = !!body.isSample;
  if (body.sortOrder != null) patch.sortOrder = Number(body.sortOrder);
  const testimonial = await updateTestimonial(id, patch as any);
  if (!testimonial) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, testimonial });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const ok = await deleteTestimonial(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
