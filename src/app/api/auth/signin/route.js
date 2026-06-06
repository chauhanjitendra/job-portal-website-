import { NextResponse } from "next/server";
import { findUserByEmail } from "@/lib/db";
import { createSessionValue, SESSION_COOKIE } from "@/lib/session";

export async function POST(request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email aur password required hai." },
      { status: 400 },
    );
  }

  const user = await findUserByEmail(email);

  if (!user || user.password !== password) {
    return NextResponse.json(
      { message: "Email ya password galat hai." },
      { status: 401 },
    );
  }

  const sessionUser = {
    name: user.name,
    email: user.email,
    role: user.role,
  };
  const response = NextResponse.json({ user: sessionUser });
  response.cookies.set(SESSION_COOKIE, createSessionValue(sessionUser), {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return response;
}
