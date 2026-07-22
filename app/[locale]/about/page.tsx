import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/getDictionary";
import SectionReveal from "@/components/ui/SectionReveal";

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const about = dict.about;

  return (
    <>
      <section className="relative overflow-hidden px-6 py-24 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-180px] h-[600px] w-[600px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(90% 0.06 70) 0%, transparent 72%)",
          }}
        />
        <SectionReveal className="relative">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-from">
            {about.storyEyebrow}
          </p>
          <h1 className="mx-auto mt-4 max-w-[14ch] font-heading text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            {about.heading}
          </h1>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 sm:px-12">
        <SectionReveal className="grid gap-12 md:grid-cols-2 md:gap-16 md:items-start">
          <div>
            <h2 className="font-heading text-2xl font-medium">
              {about.practiceHeading}
            </h2>
            <div
              className="mt-4 leading-relaxed text-muted [&>h2:first-child]:mt-0 [&>h2]:mt-8 [&>h2]:font-heading [&>h2]:text-lg [&>h2]:font-medium [&>h2]:text-foreground [&>p]:mt-3"
              dangerouslySetInnerHTML={{ __html: about.body }}
            />
          </div>

          <div className="text-center md:text-left">
            <div className="mx-auto h-48 w-48 overflow-hidden rounded-full ring-1 ring-accent-from/40 md:mx-0">
              <Image
                src="/images/shri-mataji.jpg"
                alt="Shri Mataji Nirmala Devi"
                width={192}
                height={192}
                className="h-full w-full object-cover"
                style={{ objectPosition: "center 12%" }}
              />
            </div>
            <h3 className="mt-6 font-heading text-xl font-medium">
              {dict.hero.photoCaption}
            </h3>
            <p className="mt-1 text-sm text-muted">{about.founderTitle}</p>
            <p className="mt-1 text-[12px] text-accent-from">
              {about.founderLifespan}
            </p>
            <div
              className="mt-4 leading-relaxed text-muted [&>p]:mt-3 [&>p:first-child]:mt-0"
              dangerouslySetInnerHTML={{ __html: about.founderBio }}
            />
          </div>
        </SectionReveal>
      </section>

      <section className="px-6 py-20 sm:px-12">
        <SectionReveal>
          {about.quotes.map((quote, i) => (
            <blockquote
              key={i}
              className="mx-auto max-w-3xl py-16 text-center"
            >
              <p className="font-heading text-2xl italic leading-snug text-foreground sm:text-3xl">
                “{quote.text}”
              </p>
              <cite className="mt-4 block text-[11px] not-italic uppercase tracking-[0.14em] text-accent-from">
                {quote.attribution}
              </cite>
            </blockquote>
          ))}
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:px-12">
        <SectionReveal>
          <h2 className="font-heading text-2xl font-medium sm:text-3xl">
            {about.tnHeading}
          </h2>
          <div
            className="mt-4 leading-relaxed text-muted [&>p]:mt-3 [&>p:first-child]:mt-0"
            dangerouslySetInnerHTML={{ __html: about.tnBody }}
          />
        </SectionReveal>
      </section>
    </>
  );
}
