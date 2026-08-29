import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";
import SectionReveal from "@/components/ui/SectionReveal";

export default function CentersTeaser({
  dict,
  locale,
  totalCenters,
  totalRegions,
}: {
  dict: Dictionary["centersTeaser"];
  locale: Locale;
  totalCenters: number;
  totalRegions: number;
}) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-6 sm:px-12">
      <SectionReveal>
        <div className="flex items-center justify-between gap-6 rounded-3xl border border-edge bg-card p-9">
          <div>
            <h2 className="font-heading text-2xl font-medium">
              {dict.heading}
            </h2>
            <p className="mt-2.5 max-w-[56ch] leading-relaxed text-muted">
              {dict.body
                .replace("{count}", String(totalCenters))
                .replace("{cityCount}", String(totalRegions))}
            </p>
            <Link
              href={`/${locale}/centers`}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {dict.cta} →
            </Link>
          </div>
          <div
            aria-hidden="true"
            className="hidden h-24 w-24 shrink-0 rounded-full sm:block"
            style={{
              background:
                "repeating-linear-gradient(45deg, oklch(90% 0.05 70) 0 8px, oklch(85% 0.08 60) 8px 16px)",
            }}
          />
        </div>
      </SectionReveal>
    </section>
  );
}
