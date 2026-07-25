import { NextResponse } from "next/server";

const routes = {
  101: "/head-office",
  202: "/bijli",
  301: "/rmc",
  303: "/suda",
  404: "/dmc",
  505: "/dashboard",
  601: "/bhilai",
};

export function middleware(request) {
  const token = request.cookies.get("accessToken");
  const currentUserCookie = request.cookies.get("user");

  const currentUser = currentUserCookie
    ? JSON.parse(currentUserCookie.value)
    : null;

  const loginUrl = new URL("/login", request.url);

  // If token is missing or invalid, redirect to login
  if (!token?.value) {
    // Check if the current page is NOT the login page, only redirect if they're not already there
    if (request.nextUrl.pathname !== loginUrl.pathname) {
      return NextResponse.redirect(loginUrl);
    }
  }

  // If user is on /login and already has a valid token, redirect them to the appropriate zone
  if (request.nextUrl.pathname === loginUrl.pathname && token?.value) {
    const redirectUrl = routes[currentUser?.zoneId] || "/dashboard"; // Fallback in case zoneId is missing
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }

  // Continue request processing if everything is valid
  return NextResponse.next();
}

// Define the matcher to apply the middleware to specific routes
export const config = {
  matcher: [
    "/bijli/:path*",
    "/head-office/:path*",
    "/suda/:path*",
    "/rmc/:path*",
    "/bhilai/:path*",
    "/dmc/:path*",
    "/dashboard/:path*",
    "/login", // Explicitly include login
  ],
};
