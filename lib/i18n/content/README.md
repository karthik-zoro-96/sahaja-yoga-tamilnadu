# Editing the website's text

This folder is the **only** place you need to touch to change words on the site. You do not need to know how to code.

There are two kinds of files here:

- **`en.json` / `ta.json`** — short bits of text: headings, button labels, quotes. English is in `en.json`, Tamil is in `ta.json`.
- **`prose/*.md`** — longer paragraphs. Each is named for the section it belongs to, with `.en.md` or `.ta.md` at the end for the language.

## Examples

**To change the hero headline** ("Find stillness within."): open `en.json`, find `"title"` inside the `"hero"` section, and edit the text between the quotes. Leave the quotes themselves in place.

**To add, remove, or edit a quote** on the About page: open `en.json` (or `ta.json` for the Tamil version), find the `"quotes"` list inside `"about"`. Copy one of the existing entries — the whole `{ "text": "...", "attribution": "..." }` part — paste it as a new line, and change the wording. Make sure every entry except the last one ends with a comma.

**To update the About page paragraph, founder biography, or Tamil Nadu section**: open the matching file in `prose/` — for example `prose/about-body.en.md` — and edit it like a normal document (Word, Google Docs). No special formatting needed; just write normal sentences and paragraphs.

**To update contact details** (phone, email, WhatsApp): open `contact-info.json` and edit the values. This file isn't split by language since phone numbers and emails are the same in both.

## A few rules for the `.json` files

- Every piece of text stays inside double quotes `"like this"`.
- Every line except the last one in a list needs a comma `,` at the end.
- Don't delete the `{` `}` `[` `]` brackets — just change the text inside the quotes.
- If you're not sure you got it right, save a copy of the file before you start editing, so you can undo by pasting it back.

## What NOT to touch

Everything **outside** this `lib/i18n/content/` folder is code, and changing it can break the site. In particular, please leave alone:

- The `app/` folder
- The `components/` folder
- Any file ending in `.ts` or `.tsx` (including `lib/i18n/types.ts`, `lib/i18n/getDictionary.ts`, `lib/i18n/locales.ts`)
- `package.json`, `next.config.ts`, and any other config file at the top level of the project

If a page needs a new kind of content this folder doesn't cover yet (like a full Centers directory or an Events calendar), that'll be added by a developer alongside the page itself — just ask.
