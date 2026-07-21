import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileMenu from "@/components/MobileMenu";

function Logo() {
  return (
    <svg width="38" height="38" viewBox="0 0 80 80" aria-hidden="true">
      <g transform="translate(40,40)">
        <ellipse cx="0" cy="-22" rx="10" ry="20" fill="oklch(76% 0.09 350)" />
        <ellipse
          cx="0"
          cy="-22"
          rx="10"
          ry="20"
          fill="oklch(76% 0.09 350)"
          transform="rotate(60)"
        />
        <ellipse
          cx="0"
          cy="-22"
          rx="10"
          ry="20"
          fill="oklch(76% 0.09 350)"
          transform="rotate(120)"
        />
        <ellipse
          cx="0"
          cy="-22"
          rx="10"
          ry="20"
          fill="oklch(78% 0.12 70)"
          transform="rotate(180)"
        />
        <ellipse
          cx="0"
          cy="-22"
          rx="10"
          ry="20"
          fill="oklch(78% 0.12 70)"
          transform="rotate(240)"
        />
        <ellipse
          cx="0"
          cy="-22"
          rx="10"
          ry="20"
          fill="oklch(78% 0.12 70)"
          transform="rotate(300)"
        />
        <circle r="9" fill="oklch(27% 0.02 40)" />
      </g>
    </svg>
  );
}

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
          <Logo />
          <span className="whitespace-nowrap font-heading text-[19px] font-medium">
            {locale === "ta" ? (
              "சஹஜ யோகா தமிழ்நாடு"
            ) : (
              <>
                Sahaja Yoga <span className="opacity-70">Tamil Nadu</span>
              </>
            )}
          </span>
        </div>

        <nav
          className="hidden items-center gap-5 text-[13px] lg:flex"
          aria-label="Primary"
        >
          <span className="font-semibold">{dict.home}</span>
          <span
            className="whitespace-nowrap rounded-full border border-edge px-3 py-1 text-muted"
            aria-label={`${dict.centers} — ${dict.comingSoon}`}
          >
            {dict.centers} · {dict.comingSoon}
          </span>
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
