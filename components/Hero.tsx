"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";
import WordReveal from "@/components/ui/WordReveal";
import BlurReveal from "@/components/ui/BlurReveal";

// Reveal schedule: each delay starts only after the previous element has
// visually settled (see plan) — not a flat/even stagger.
const EYEBROW_DELAY = 0;
const HEADLINE_DELAY = 0.2;
const HEADLINE_STAGGER = 0.06;
const HEADLINE_WORD_DURATION = 0.4;
// Headline settle time: HEADLINE_DELAY + (words-1)*STAGGER + WORD_DURATION.
const TAMIL_DELAY = 0.75;
const SUBHEADING_DELAY = 1.15;
const SUBHEADING_DURATION = 0.6;
const PHOTO_DELAY = 1.8;
const PHOTO_DURATION = 0.7;
const CTA_DELAY = 2.55;
// Breath/halo loop starts right as the photo's entrance finishes.
const BREATH_DELAY = PHOTO_DELAY + PHOTO_DURATION;

export default function Hero({
  dict,
  locale,
}: {
  dict: Dictionary["hero"];
  locale: Locale;
}) {
  const reduceMotion = useReducedMotion();
  const headlineClassName =
    locale === "en"
      ? "relative mt-4 max-w-5xl text-center font-heading text-5xl font-medium leading-tight md:text-6xl lg:text-7xl"
      : "relative mt-4 max-w-4xl text-center font-heading text-4xl font-medium leading-tight sm:text-5xl";

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-6 sm:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(90% 0.06 70) 0%, transparent 72%)",
        }}
      />

      <motion.p
        className="relative text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-from"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: EYEBROW_DELAY, ease: "easeInOut" }}
      >
        {dict.eyebrow}
      </motion.p>

      <WordReveal
        as="h1"
        text={dict.title}
        className={headlineClassName}
        delay={HEADLINE_DELAY}
        stagger={HEADLINE_STAGGER}
        wordDuration={HEADLINE_WORD_DURATION}
      />

      {dict.tamilAccent && (
        <motion.p
          className="relative mt-3 text-center text-base font-light text-accent-from"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.35,
            delay: TAMIL_DELAY,
            ease: "easeInOut",
          }}
        >
          {dict.tamilAccent}
        </motion.p>
      )}

      <BlurReveal
        text={dict.subtitle}
        className="relative mx-auto mt-4 max-w-[48ch] text-center text-base leading-relaxed text-muted"
        delay={SUBHEADING_DELAY}
        duration={SUBHEADING_DURATION}
      />

      <div className="relative mt-6 flex flex-col items-center">
        <div className="relative">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[6%] rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--accent-to) 30%, transparent) 0%, color-mix(in srgb, var(--accent-from) 30%, transparent) 60%, transparent 100%)",
            }}
            initial={{ opacity: 0 }}
            animate={
              reduceMotion
                ? { opacity: 0.5 }
                : { opacity: [0.4, 0.6, 0.4], scale: [1, 1.08, 1] }
            }
            transition={
              reduceMotion
                ? { duration: 0.6, delay: PHOTO_DELAY, ease: "easeInOut" }
                : {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: BREATH_DELAY,
                  }
            }
          />
          <motion.div
            className="relative aspect-square w-[220px] overflow-hidden rounded-full sm:w-[280px]"
            style={{
              boxShadow:
                "0 0 0 6px var(--background), 0 0 0 8px oklch(88% 0.06 70)",
            }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: PHOTO_DURATION,
              delay: PHOTO_DELAY,
              ease: "easeInOut",
            }}
          >
            <motion.div
              className="absolute inset-0"
              animate={reduceMotion ? undefined : { scale: [1, 1.015, 1] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: BREATH_DELAY,
                    }
              }
            >
              <Image
                src="/images/shri-mataji.jpg"
                alt="Shri Mataji Nirmala Devi"
                fill
                sizes="(min-width: 640px) 280px, 220px"
                className="object-cover"
                style={{ objectPosition: "center 12%" }}
                priority
              />
            </motion.div>
          </motion.div>
        </div>
        <motion.p
          className="relative mt-4 text-xs text-accent-from"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.4,
            delay: PHOTO_DELAY + 0.2,
            ease: "easeInOut",
          }}
        >
          {dict.photoCaption}
        </motion.p>
      </div>

      <motion.div
        className="relative mt-6 flex justify-center gap-3.5"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: CTA_DELAY, ease: "easeInOut" }}
      >
        <a
          href="#contact"
          className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
        >
          {dict.primaryCta}
        </a>
        <a
          href="#about"
          className="rounded-full border border-edge px-6 py-3 text-sm font-medium"
        >
          {dict.secondaryCta}
        </a>
      </motion.div>
    </section>
  );
}
