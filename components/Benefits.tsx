import type { Dictionary } from "@/lib/i18n/types";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Benefits({ dict }: { dict: Dictionary["benefits"] }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16 sm:px-12">
      <SectionReveal>
        <h2 className="text-center font-heading text-2xl font-medium sm:text-3xl">
          {dict.heading}
        </h2>
        <ol className="mt-8 flex flex-col gap-4">
          {dict.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 shrink-0 text-sm font-semibold text-accent-from">
                {i + 1}.
              </span>
              <span className="leading-relaxed text-muted">{item}</span>
            </li>
          ))}
        </ol>
      </SectionReveal>
    </section>
  );
}
