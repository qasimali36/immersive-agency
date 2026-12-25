import { NextResponse } from "next/server";
import { isAdminAuthed } from "@/lib/adminAuth";
import { getSubscribers } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const subscribers = await getSubscribers();
  return NextResponse.json({ subscribers });
}
