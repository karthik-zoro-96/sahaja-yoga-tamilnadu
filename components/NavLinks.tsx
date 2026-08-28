"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";

export default function NavLinks({
  locale,
  dict,
  linkClassName,
}: {
  locale: Locale;
  dict: Dictionary["nav"];
  linkClassName?: string;
}) {
  const pathname = usePathname();
  const isHomeActive = pathname === `/${locale}`;
  const isAboutActive = pathname.startsWith(`/${locale}/about`);
  const isCentersActive = pathname.startsWith(`/${locale}/centers`);

  return (
    <>
      <Link
        href={`/${locale}`}
        className={`${linkClassName ?? ""} ${isHomeActive ? "font-semibold" : "text-muted"}`}
      >
        {dict.home}
      </Link>
      <Link
        href={`/${locale}/about`}
        className={`${linkClassName ?? ""} ${isAboutActive ? "font-semibold" : "text-muted"}`}
      >
        {dict.about}
      </Link>
      <Link
        href={`/${locale}/centers`}
        className={`${linkClassName ?? ""} ${isCentersActive ? "font-semibold" : "text-muted"}`}
      >
        {dict.centers}
      </Link>
    </>
  );
}
