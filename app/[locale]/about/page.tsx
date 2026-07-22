import Image from "next/image";
import Link from "next/link";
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

      <section className="mx-auto max-w-2xl px-6 py-20 sm:px-12">
        <SectionReveal>
          <div
            className="leading-relaxed text-muted [&>*:first-child]:mt-0 [&>h2]:mt-8 [&>h2]:font-heading [&>h2]:text-lg [&>h2]:font-medium [&>h2]:text-foreground [&>p]:mt-3"
            dangerouslySetInnerHTML={{ __html: about.body }}
          />
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center sm:px-12">
        <SectionReveal>
          <div className="mx-auto h-56 w-56 overflow-hidden rounded-full ring-1 ring-accent-from/40">
            <Image
              src="/images/shri-mataji.jpg"
              alt="Shri Mataji Nirmala Devi"
              width={224}
              height={224}
              className="h-full w-full object-cover"
              style={{ objectPosition: "center 12%" }}
            />
          </div>
          <h2 className="mt-8 text-center font-heading text-2xl font-medium">
            {dict.hero.photoCaption}
          </h2>
          <p className="mt-2 text-center text-sm text-muted">
            {about.founderTitle} ·{" "}
            <span className="text-accent-from">{about.founderLifespan}</span>
          </p>
          <div
            className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-muted [&>p]:mt-3 [&>p:first-child]:mt-0"
            dangerouslySetInnerHTML={{ __html: about.founderBio }}
          />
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
          <Link
            href={`/${locale}#contact`}
            className="mt-12 inline-block rounded-full border border-edge px-6 py-3 text-sm font-medium"
          >
            {dict.contact.heading} →
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}
