import type { Metadata } from "next";
import { Work_Sans, Noto_Sans_Tamil, Spectral, Noto_Serif_Tamil } from "next/font/google";
import { notFound } from "next/navigation";
import { locales, hasLocale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/getDictionary";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-sans-tamil",
  subsets: ["tamil"],
});

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-noto-serif-tamil",
  subsets: ["tamil"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: { en: "/en", ta: "/ta" },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${workSans.variable} ${notoSansTamil.variable} ${spectral.variable} ${notoSerifTamil.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-card px-4 py-2 font-sans text-sm focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
        >
          {dict.nav.skipToContent}
        </a>
        <Header locale={locale} dict={dict.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer dict={dict.footer} />
      </body>
    </html>
  );
}
