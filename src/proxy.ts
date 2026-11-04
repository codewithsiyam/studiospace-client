import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Private routes. A missing session cookie is redirected before any page code runs.
// (Cookie presence is only a fast gate: the Express API verifies the session on every request.)
export function proxy(request: NextRequest) {
  const session = getSessionCookie(request, { cookiePrefix: "studiospace" });
  if (!session) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/add-studio/:path*", "/my-listings/:path*", "/my-bookings/:path*", "/host-requests/:path*", "/studios/edit/:path*", "/saved/:path*"],
};
