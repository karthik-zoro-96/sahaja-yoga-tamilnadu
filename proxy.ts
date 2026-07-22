import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale } from "@/lib/i18n/locales";

// Bare "/" has no matching route (the root layout lives under app/[locale]/),
// so redirect it to the default locale. No Accept-Language negotiation.
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
}

export const config = {
  matcher: "/",
};
