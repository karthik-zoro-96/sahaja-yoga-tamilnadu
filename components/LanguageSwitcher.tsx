"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/locales";

const segments: { locale: Locale; label: string; tamil?: boolean }[] = [
  { locale: "en", label: "EN" },
  { locale: "ta", label: "தமிழ்", tamil: true },
];

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  function hrefFor(target: Locale) {
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }

  return (
    <span className="flex gap-0.5 rounded-full border border-edge p-0.5 text-[11px] font-semibold">
      {segments.map((segment) => {
        const isActive = segment.locale === locale;
        const className = `rounded-full px-2.5 py-1 ${
          segment.tamil ? "font-sans" : ""
        } ${isActive ? "bg-foreground text-background" : "text-muted"}`;

        if (isActive) {
          return (
            <span key={segment.locale} className={className}>
              {segment.label}
            </span>
          );
        }

        return (
          <Link key={segment.locale} href={hrefFor(segment.locale)} className={className}>
            {segment.label}
          </Link>
        );
      })}
    </span>
  );
}
