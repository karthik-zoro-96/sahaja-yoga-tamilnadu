import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Bare "/" has no matching route (the root layout lives under app/[locale]/),
// so redirect it to the default locale. No Accept-Language negotiation.
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL("/en", request.url));
}

export const config = {
  matcher: "/",
};
