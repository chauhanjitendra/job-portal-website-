import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createJob, getJobs } from "@/lib/db";
import {
  isAdminSession,
  parseSessionValue,
  SESSION_COOKIE,
} from "@/lib/session";

export async function GET() {
  const jobs = await getJobs();
  return NextResponse.json({ jobs });
}

export async function POST(request) {
  const cookieStore = await cookies();
  const session = parseSessionValue(cookieStore.get(SESSION_COOKIE)?.value);

  if (!isAdminSession(session)) {
    return NextResponse.json({ message: "Only admin allowed." }, { status: 403 });
  }

  const payload = await request.json();
  const job = await createJob(payload);

  return NextResponse.json({ job }, { status: 201 });
}
