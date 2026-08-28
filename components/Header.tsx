import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

export default function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary["nav"];
}) {
  return (
    <header className="border-b border-edge">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4 sm:px-12">
        <div className="flex items-center gap-3.5">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
            <Image
              src="/images/shri-mataji.jpg"
              alt=""
              width={36}
              height={36}
              className="h-full w-full object-cover"
              style={{ objectPosition: "center 12%" }}
            />
          </div>
          <span className="whitespace-nowrap font-heading text-[19px] font-medium">
            {dict.siteName}{" "}
            <span className="opacity-70">{dict.siteNameSecondary}</span>
          </span>
        </div>

        <nav
          className="hidden items-center gap-5 text-[13px] lg:flex"
          aria-label="Primary"
        >
          <NavLinks locale={locale} dict={dict} />
          <span
            className="whitespace-nowrap rounded-full border border-edge px-3 py-1 text-muted"
            aria-label={`${dict.events} — ${dict.comingSoon}`}
          >
            {dict.events} · {dict.comingSoon}
          </span>
          <LanguageSwitcher locale={locale} />
        </nav>

        <div className="lg:hidden">
          <MobileMenu locale={locale} dict={dict} />
        </div>
      </div>
    </header>
  );
}
