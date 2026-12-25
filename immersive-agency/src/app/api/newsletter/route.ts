import { NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let rawEmail = "";
    let source = "footer";

    if (contentType.includes("application/json")) {
      const body = await req.json().catch(() => ({}));
      rawEmail = String(body?.email || "");
      source = String(body?.source || "footer").slice(0, 40);
    } else {
      const form = await req.formData().catch(() => null);
      rawEmail = String(form?.get("email") || "");
    }

    const email = rawEmail.trim().toLowerCase();
    if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    const { duplicate } = await subscribeNewsletter(email, source);
    return NextResponse.json({
      ok: true,
      duplicate,
      message: duplicate ? "You're already on the list — thanks for checking back." : "You're in. Watch your inbox for the next signal.",
    });
  } catch (error) {
    console.error("Newsletter subscription failed", error);
    return NextResponse.json({ ok: false, error: "Could not subscribe right now. Please try again." }, { status: 500 });
  }
}
