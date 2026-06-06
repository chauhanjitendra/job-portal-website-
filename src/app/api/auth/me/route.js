import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { parseSessionValue, SESSION_COOKIE } from "@/lib/session";

export async function GET() {
  const cookieStore = await cookies();
  const user = parseSessionValue(cookieStore.get(SESSION_COOKIE)?.value);

  return NextResponse.json({ user });
}
