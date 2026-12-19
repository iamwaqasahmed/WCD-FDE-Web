import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const protectedPages = [/^\/course(?:\/|$)/, /^\/lessons(?:\/|$)/];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!protectedPages.some((pattern) => pattern.test(pathname))) {
    return NextResponse.next();
  }
  if (getSessionCookie(request)) return NextResponse.next();
  const signIn = new URL("/sign-in", request.url);
  signIn.searchParams.set("next", pathname);
  return NextResponse.redirect(signIn);
}

export const config = {
  matcher: ["/course/:path*", "/lessons/:path*"],
};
