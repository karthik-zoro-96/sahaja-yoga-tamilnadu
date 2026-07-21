# Code Review Pass — Initial Prototype

**Project:** Sahaja Yoga Tamil Nadu (`sahaja-yoga-tn`)  
**Date:** 2026-07-21  
**Purpose:** Pre-commit review for the initial prototype — intended for stakeholder preview before refinement and launch.

---

## Verdict

**Safe to commit and push.** No secrets or credentials found. Architecture is clean and appropriate for a v0.1 bilingual landing page. Known gaps are documented below and are acceptable for a prototype demo; address before public launch.

---

## Secrets Scan

| Check | Result |
|-------|--------|
| `.env` / `.env.local` | None present |
| API keys, tokens, JWTs | None found |
| `process.env` / `NEXT_PUBLIC_*` | None |
| Auth / DB / email integrations | None |
| Real contact data | Placeholders only (`+91 00000 00000`, `info@example.org`) |
| `.gitignore` | Covers `.env*`, `.next/`, `node_modules/`, `*.pem`, `.vercel` |

**Exclude from commit:** `i-LDN4M6R-XL.jpg` at repo root — duplicate of `public/images/shri-mataji.jpg`, not referenced in code.

---

## What's Working Well

### Architecture
- Server components by default; `"use client"` only for animation and language switching
- Typed dictionary pattern (`Dictionary` → `en.ts` / `ta.ts` → `getDictionary()`)
- `server-only` on dictionary loader prevents accidental client bundling
- Locale-independent contact facts in `lib/contact.ts`
- `generateStaticParams` + `dynamicParams = false` for `/en` and `/ta`
- `proxy.ts` redirects `/` → `/en` (Next.js 16 pattern)

### Quality
- `useReducedMotion` respected in all animation components
- Skip link, focus-visible styles, semantic landmarks
- `next/image` with `priority`, `sizes`, and meaningful `alt`
- Tailwind v4 `@theme inline` tokens — consistent with workspace conventions
- ESLint passes clean

---

## Known Gaps (Prototype OK · Fix Before Launch)

### UX / Accessibility
- [ ] Hero CTAs styled as buttons but are non-interactive `<span>` elements — wire to `#about` / `#contact` or mark disabled
- [ ] Header nav will crowd on mobile — no collapse/hamburger yet
- [ ] Skip link hardcoded in English on Tamil route
- [ ] Tamil `photoCaption` still in English
- [ ] Header site name hardcoded outside dictionaries

### SEO (before deploy)
- [ ] No `metadataBase` (needed for absolute URLs on Vercel)
- [ ] No Open Graph / Twitter cards
- [ ] No `x-default` hreflang alternate
- [ ] No custom `not-found` page

### Maintainability
- [ ] `defaultLocale` exported but unused — `proxy.ts` hardcodes `/en`
- [ ] `getDictionary()` called in both layout and page — consider `React.cache()`
- [ ] `AGENTS.md` mentions Noto/Baloo fonts; code uses Work Sans/Spectral (docs drift)

### Performance (optional refinements)
- [ ] Four Google fonts loaded on every page — could load Tamil fonts only on `/ta`
- [ ] Hero image ~158 KB source — acceptable; Next.js will optimize on build
- [ ] `framer-motion` client bundle — reasonable for animated hero; majority of page is SSR

---

## i18n Notes

| Scenario | Behavior |
|----------|----------|
| `/` | Redirects to `/en` |
| `/en`, `/ta` | Static pre-rendered pages |
| Invalid locale (`/fr`) | 404 via `notFound()` |
| Language switcher | Swaps locale segment — ready for future nested routes |
| Accept-Language | Not used — intentional; users pick language explicitly |

**Future edge case:** When Hero CTAs link to `#contact`, update `LanguageSwitcher` to preserve hash fragments across locale switches.

---

## Prototype Scope (Current)

**Included:**
- Bilingual home page (`/en`, `/ta`)
- Hero with staged animation
- About, Centers teaser (coming soon), Contact (placeholder details)
- Language switcher

**Deliberately not included (future phases):**
- Centers / Events pages
- Contact form
- Real copy and contact details (all marked PLACEHOLDER)

---

## Recommended Next Steps After Stakeholder Approval

1. Replace placeholder copy and contact details in `lib/contact.ts` and dictionaries
2. Wire Hero CTAs to in-page sections
3. Responsive mobile header
4. SEO metadata + `metadataBase` before Vercel deploy
5. Custom 404 page
6. Locale-conditional font loading

---

## Commit Checklist

- [x] No secrets exposed
- [x] Lint clean
- [x] Exclude `i-LDN4M6R-XL.jpg` from commit
- [ ] Add git remote and push initial prototype
