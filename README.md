# Gill Furniture — Website

A Next.js (App Router + TypeScript + Tailwind CSS v4) build for Gill Furniture,
a custom furniture maker in Kew, Johannesburg, South Africa. Trilingual:
English, Afrikaans, isiZulu.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it will redirect to http://localhost:3000/en

## Languages

- `/en` — English (default)
- `/af` — Afrikaans
- `/zu` — isiZulu

A language switcher sits in the header. All site chrome (nav, headings,
buttons, footer, trust strip, custom-order steps, etc.) is translated in
`messages/en.json`, `messages/af.json`, `messages/zu.json`.

**Important:** the isiZulu translation was machine-generated as a starting
point. Given how much trust language carries with customers (especially the
"cash on delivery" and scam-warning lines), get it checked by a native
isiZulu speaker before relying on it in production. Same goes for Afrikaans,
though that one is more straightforward.

**Product data is now trilingual too** — names, prices, dimensions and
descriptions live in `messages/*.json` under the `products` namespace
(keyed by a camelCase version of the product's slug, e.g.
`shaker-kitchen-cabinet` → `shakerKitchenCabinet`). `lib/products.ts` only
holds the slug, category, and real photo paths — add a new product there,
then add matching entries to all three `products.*` blocks in the message
files.

## Real product photos

Real photos are wired in for Kitchen Cabinets, Wardrobes, TV Units, and one
Custom Furniture example (15 photos total, in `public/images/`). **Bedroom
Furniture and the rest of Custom Furniture still use the placeholder
swatch** (`components/MediaSwatch.tsx`) — send more photos and they can be
added the same way:

1. Drop the photo in `public/images/`.
2. Add its path to that product's `images: [...]` array in `lib/products.ts`
   (or add a new product entry).
3. `components/Photo.tsx` automatically uses the real photo instead of the
   placeholder swatch once a path is present — no other code changes needed.

## What's here

- `/` — Home (hero, trust strip, categories, featured products, custom-order banner, gallery preview)
- `/catalogue` — all categories
- `/catalogue/[slug]` — products in one category (e.g. `/en/catalogue/wardrobes`)
- `/product/[slug]` — single product detail page
- `/custom-furniture` — made-to-order process
- `/gallery` — completed work + TikTok link
- `/about` — brand story
- `/contact` — phone, WhatsApp, email, location

## Content that still needs the client

- **Real product photos.** `components/MediaSwatch.tsx` renders a placeholder
  wood-grain swatch wherever a photo is expected — swap these for real
  `<Image>` tags once photos come in.
- **Real product list, prices, dimensions** — edit `lib/products.ts`.
- **Logo** — currently just a text wordmark in `components/Header.tsx`. Drop
  in a real logo file once the client provides a clean (non-poster) version.
- **WhatsApp numbers / email / location** — all centralised in
  `lib/site-config.ts`, already filled in with what the client gave us.
- **isiZulu translation review** — see note above.

## How translations work (next-intl)

- `i18n/routing.ts` — the three locales and default locale.
- `messages/*.json` — one file per language, same key structure in each.
- Any page/component reads text via `useTranslations()` (client) or
  `getTranslations()` (server) instead of hardcoding strings.
- To add a new language: add its code to `i18n/routing.ts`, copy
  `messages/en.json` to `messages/<code>.json` and translate the values —
  keys must stay identical.
- To edit existing copy: just edit the string values in the `messages/*.json`
  files, no component changes needed.

## Notes

- No external web fonts are loaded — uses system font stacks for both the
  display serif and body sans. This keeps the site fast on mobile data,
  which matters for the South African audience described in the brief.
- WhatsApp links use `wa.me` with the number and a pre-filled message per
  page/product, so every "Enquire" button opens a relevant chat.
- Built with Tailwind CSS v4 (`@theme inline` tokens in `app/globals.css`
  hold the color palette — edit there to adjust brand colors).
