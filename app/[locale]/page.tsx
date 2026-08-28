import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/getDictionary";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import About from "@/components/About";
import CentersTeaser from "@/components/CentersTeaser";
import ContactInfo from "@/components/ContactInfo";

export default async function HomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      <Hero dict={dict.hero} locale={locale} />
      <Benefits dict={dict.benefits} />
      <About dict={dict.about} locale={locale} />
      <CentersTeaser dict={dict.centersTeaser} />
      <ContactInfo dict={dict.contact} />
    </>
  );
}
