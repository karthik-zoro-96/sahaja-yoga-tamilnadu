import type { Dictionary } from "@/lib/i18n/types";
import SectionReveal from "@/components/ui/SectionReveal";

export default function CentersTeaser({
  dict,
}: {
  dict: Dictionary["centersTeaser"];
}) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-6 sm:px-12">
      <SectionReveal>
        <div className="flex items-center justify-between gap-6 rounded-3xl border border-edge bg-card p-9">
          <div>
            <div className="mb-2.5 flex items-center gap-3.5">
              <h2 className="font-heading text-2xl font-medium">
                {dict.heading}
              </h2>
              <span className="shrink-0 rounded-full border border-accent-from/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-from">
                {dict.comingSoon}
              </span>
            </div>
            <div
              className="max-w-[56ch] leading-relaxed text-muted"
              dangerouslySetInnerHTML={{ __html: dict.body }}
            />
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
