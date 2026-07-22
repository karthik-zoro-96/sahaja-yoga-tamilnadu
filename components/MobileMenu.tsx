"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/locales";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import NavLinks from "@/components/NavLinks";

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MobileMenu({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary["nav"];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={dict.openMenu}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-edge text-foreground"
      >
        <MenuIcon />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-foreground/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.25, ease: "easeInOut" }}
              onClick={close}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={dict.menu}
              className="fixed right-0 top-0 z-50 flex h-full w-[280px] max-w-[80vw] flex-col gap-8 bg-card px-6 py-5 shadow-xl"
              initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: reduceMotion ? 0.01 : 0.3, ease: "easeInOut" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-medium">
                  {dict.menu}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  aria-label={dict.closeMenu}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-edge text-foreground"
                >
                  <CloseIcon />
                </button>
              </div>

              <nav
                className="flex flex-col items-start gap-4 text-[15px]"
                aria-label="Primary"
              >
                <NavLinks locale={locale} dict={dict} />
                <span
                  className="rounded-full border border-edge px-3 py-1 text-muted"
                  aria-label={`${dict.centers} — ${dict.comingSoon}`}
                >
                  {dict.centers} · {dict.comingSoon}
                </span>
                <span
                  className="rounded-full border border-edge px-3 py-1 text-muted"
                  aria-label={`${dict.events} — ${dict.comingSoon}`}
                >
                  {dict.events} · {dict.comingSoon}
                </span>
                <LanguageSwitcher locale={locale} />
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
