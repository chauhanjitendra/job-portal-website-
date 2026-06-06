import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { deleteJob, updateJob } from "@/lib/db";
import {
  isAdminSession,
  parseSessionValue,
  SESSION_COOKIE,
} from "@/lib/session";

async function requireAdmin() {
  const cookieStore = await cookies();
  const session = parseSessionValue(cookieStore.get(SESSION_COOKIE)?.value);
  return isAdminSession(session);
}

export async function PUT(request, { params }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ message: "Only admin allowed." }, { status: 403 });
  }

  const { id } = await params;
  const job = await updateJob(id, await request.json());

  if (!job) {
    return NextResponse.json({ message: "Job not found." }, { status: 404 });
  }

  return NextResponse.json({ job });
}

export async function DELETE(_request, { params }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ message: "Only admin allowed." }, { status: 403 });
  }

  const { id } = await params;
  const deleted = await deleteJob(id);

  if (!deleted) {
    return NextResponse.json({ message: "Job not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
