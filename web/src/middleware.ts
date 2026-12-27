import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { GUEST_COOKIE, guestCookieOptions, isGuestId, newGuestId } from "@/lib/guest";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (getSessionCookie(request)) return response;
  const current = request.cookies.get(GUEST_COOKIE)?.value;
  if (isGuestId(current)) return response;
  response.cookies.set(GUEST_COOKIE, newGuestId(), guestCookieOptions());
  return response;
}

export const config = {
  matcher: [
    "/course",
    "/course/:path*",
    "/lessons/:path*",
    "/lectures",
    "/lectures/:path*",
    "/topics",
    "/topics/:path*",
    "/book",
    "/story",
    "/story/:path*",
    "/simulation",
    "/simulation/:path*",
    "/path",
    "/pricing",
    "/start",
    "/library",
    "/api/catalog",
    "/api/progress",
    "/api/book-progress",
    "/api/library-progress",
    "/api/topics/:path*",
    "/api/runtime",
    "/api/lessons/:path*",
    "/api/files",
    "/api/work",
    "/api/check",
    "/api/interview",
    "/api/prepare",
    "/api/steering",
    "/api/solution",
    "/api/guest/:path*",
  ],
};
