import type { Dictionary } from "@/lib/i18n/types";
import SectionReveal from "@/components/ui/SectionReveal";

export default function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section
      id="about"
      className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-12"
    >
      <SectionReveal>
        <h2 className="font-heading text-3xl font-medium">{dict.heading}</h2>
        <div
          className="mt-4 leading-relaxed text-muted [&>p]:mt-4 [&>p:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: dict.body }}
        />
        <div
          className="mt-8 leading-relaxed text-muted [&>p]:mt-4 [&>p:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: dict.founderBio }}
        />
        <div
          className="mt-8 leading-relaxed text-muted [&>p]:mt-4 [&>p:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: dict.tnBody }}
        />
        {dict.quotes.length > 0 && (
          <div className="mt-10 flex flex-col gap-6 border-t border-edge pt-8">
            {dict.quotes.map((quote, i) => (
              <blockquote key={i} className="text-center">
                <p className="font-heading text-lg italic leading-snug">
                  “{quote.text}”
                </p>
                <cite className="mt-2 block text-sm not-italic text-accent-from">
                  {quote.attribution}
                </cite>
              </blockquote>
            ))}
          </div>
        )}
      </SectionReveal>
    </section>
  );
}
