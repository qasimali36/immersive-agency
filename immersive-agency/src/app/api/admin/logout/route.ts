import { NextResponse } from "next/server";
import { clearAdminCookieOptions } from "@/lib/adminAuth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  const c = clearAdminCookieOptions();
  res.cookies.set(c.name, c.value, {
    httpOnly: c.httpOnly,
    sameSite: c.sameSite,
    secure: c.secure,
    path: c.path,
    maxAge: c.maxAge,
  });
  return res;
}
