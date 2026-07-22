import "server-only";
import { cache } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import type { Locale } from "./locales";
import type { Dictionary } from "./types";

// Everything in en.json/ta.json except the prose fields, which are sourced
// from lib/i18n/content/prose/*.md instead (see lib/i18n/content/README.md).
type JsonContent = Omit<Dictionary, "about" | "centersTeaser" | "contact"> & {
  about: Omit<Dictionary["about"], "body" | "founderBio" | "tnBody">;
  centersTeaser: Omit<Dictionary["centersTeaser"], "body">;
  contact: Omit<Dictionary["contact"], "body">;
};

const jsonContent: Record<Locale, () => Promise<{ default: JsonContent }>> = {
  en: () => import("./content/en.json"),
  ta: () => import("./content/ta.json"),
};

const contentDir = path.join(process.cwd(), "lib", "i18n", "content");

async function readProse(name: string, locale: Locale): Promise<string> {
  const raw = await readFile(
    path.join(contentDir, "prose", `${name}.${locale}.md`),
    "utf-8",
  );
  return marked.parse(raw) as string;
}

export const getDictionary = cache(
  async (locale: Locale): Promise<Dictionary> => {
    const { default: json } = await jsonContent[locale]();

    const [aboutBody, founderBio, tnBody, centersTeaserBody, contactBody] =
      await Promise.all([
        readProse("about-body", locale),
        readProse("about-founder-bio", locale),
        readProse("about-tn-body", locale),
        readProse("centers-teaser", locale),
        readProse("contact", locale),
      ]);

    return {
      ...json,
      about: { ...json.about, body: aboutBody, founderBio, tnBody },
      centersTeaser: { ...json.centersTeaser, body: centersTeaserBody },
      contact: { ...json.contact, body: contactBody },
    };
  },
);
