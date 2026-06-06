import { NextResponse } from "next/server";
import { createUser } from "@/lib/db";
import { createSessionValue, SESSION_COOKIE } from "@/lib/session";

export async function POST(request) {
  const { name, email, password } = await request.json();

  if (!name || !email || !password) {
    return NextResponse.json(
      { message: "Name, email aur password required hai." },
      { status: 400 },
    );
  }

  const user = await createUser({ name, email, password });

  if (!user) {
    return NextResponse.json(
      { message: "Is email se account already hai." },
      { status: 409 },
    );
  }

  const sessionUser = {
    name: user.name,
    email: user.email,
    role: user.role,
  };
  const response = NextResponse.json({ user: sessionUser }, { status: 201 });
  response.cookies.set(SESSION_COOKIE, createSessionValue(sessionUser), {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return response;
}
