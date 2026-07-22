import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";
import SectionReveal from "@/components/ui/SectionReveal";

export default function About({
  dict,
  locale,
}: {
  dict: Dictionary["about"];
  locale: Locale;
}) {
  return (
    <section
      id="about"
      className="mx-auto max-w-2xl px-6 py-24 text-center sm:px-12"
    >
      <SectionReveal>
        <p className="mt-0 text-[13px] uppercase tracking-[0.14em] text-accent-from">
          {dict.eyebrow}
        </p>
        <h2 className="mt-4 font-heading text-3xl font-medium leading-tight sm:text-4xl">
          {dict.title}
        </h2>
        <p className="mt-6 leading-relaxed text-muted">{dict.summary}</p>

        <div className="mt-12">
          <p className="font-heading text-2xl italic leading-snug">
            “{dict.quote}”
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-accent-from">
            {dict.quoteAttribution}
          </p>
        </div>

        <Link
          href={`/${locale}/about`}
          className="mt-12 inline-block rounded-full border border-edge px-6 py-3 text-sm font-medium"
        >
          {dict.aboutCtaText} →
        </Link>
      </SectionReveal>
    </section>
  );
}
