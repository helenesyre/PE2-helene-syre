import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LoginResponseData } from "./app/_lib/types";

export async function middleware(request: NextRequest) {
  if (!request.cookies.get("auth")?.value) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  const authCookie = request.cookies.get("auth")?.value;
  // decode base64 json string from auth cookie
  const decodedAuthCookie: LoginResponseData | null = authCookie
    ? (JSON.parse(atob(authCookie)).state?.data ?? null)
    : null;
  if (
    request.nextUrl.pathname.startsWith("/bookings") &&
    !decodedAuthCookie?.venueManager
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (
    request.nextUrl.pathname.startsWith("/venues/edit") &&
    !decodedAuthCookie?.venueManager
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (
    request.nextUrl.pathname.startsWith("/venues/create") &&
    !decodedAuthCookie?.venueManager
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile",
    "/profile/edit",
    "/venues/create",
    "/venues/edit/:id",
    "/bookings",
  ],
};
