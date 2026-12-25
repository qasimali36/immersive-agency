import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { createLead } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const data = parsed.data;
    const lead = await createLead({
      name: data.name,
      email: data.email,
      company: data.company || undefined,
      website: data.website || undefined,
      country: data.country || undefined,
      industry: data.industry || undefined,
      services: data.services,
      budget: data.budget || undefined,
      message: data.message,
      preferredContact: data.preferredContact || undefined,
      sourcePage: data.sourcePage || undefined,
      sourceService: data.sourceService || undefined,
      type: data.type,
      preferredDate: data.preferredDate || undefined,
      preferredTime: data.preferredTime || undefined,
      timezone: data.timezone || undefined,
    });

    // Optional email notification (Resend) if configured.
    const key = process.env.RESEND_API_KEY;
    const to = process.env.NOTIFY_EMAIL_TO;
    const from = process.env.NOTIFY_EMAIL_FROM || "onboarding@resend.dev";
    if (key && to) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from,
            to: [to],
            subject: `New inquiry from ${data.name} — ${data.type}`,
            text: `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "-"}\nServices: ${data.services.join(", ")}\nBudget: ${data.budget || "-"}\nMessage: ${data.message}\nSource: ${data.sourcePage || "-"} (${data.sourceService || "-"})`,
          }),
        });
      } catch (e) {
        console.error("Email notification failed", e);
      }
    }

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
