import { NextResponse } from "next/server";
import {
  isAdminSession,
  parseSessionValue,
  SESSION_COOKIE,
} from "@/lib/session";

export function middleware(request) {
  const session = parseSessionValue(request.cookies.get(SESSION_COOKIE)?.value);

  if (!isAdminSession(session)) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
