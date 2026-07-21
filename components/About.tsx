import type { Dictionary } from "@/lib/i18n/types";
import SectionReveal from "@/components/ui/SectionReveal";

export default function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-12">
      <SectionReveal>
        <h2 className="font-heading text-3xl font-medium">{dict.heading}</h2>
        <p className="mt-4 leading-relaxed text-muted">{dict.body}</p>
      </SectionReveal>
    </section>
  );
}
