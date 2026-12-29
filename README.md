# Prairies Fodder Trading — سهول

Production website for **PRAIRIES FODDER TRADING - L.L.C - S.P.C**
(Arabic: **بري ريز لتجارة الأعلاف - ذ.م.م - ش.ش.و**), an Abu Dhabi company
engaged in the wholesale of fodder.

The site is bilingual (English / Arabic RTL) and covers the five brand sectors:
quality fodder, horses, livestock, camels and poultry.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** with bespoke section styling in `app/globals.css`
- **Framer Motion** for restrained scroll and hero motion
- **next-intl** — `en` (default, `/`) and `ar` (`/ar`)
- **next/font** — Fraunces, Hanken Grotesk, IBM Plex Mono, IBM Plex Sans Arabic
- **Resend** — wholesale enquiry delivery via `app/api/quote`

## Local development

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000  (Arabic at /ar)
```

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Environment variables

| Variable               | Purpose                                                            | Default                                   |
| ---------------------- | ------------------------------------------------------------------ | ----------------------------------------- |
| `RESEND_API_KEY`       | Resend API key. Without it, submissions are logged.                | _unset_                                   |
| `QUOTE_TO_EMAIL`       | Where quote requests are delivered.                                | `info@prairiesfodder.ae`                  |
| `QUOTE_FROM_EMAIL`     | Verified Resend sender.                                            | `Prairies Fodder <onboarding@resend.dev>` |
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG/sitemap base URL.                                     | `https://prairiesfodder.ae`               |

Public enquiry email: `info@prairiesfodder.ae`  
Direct contact: `mansouralkouwatli@prairiesfodder.ae`

## Internationalization

- Default locale `en` is served at `/`; Arabic at `/ar` (RTL).
- All strings live in `messages/en.json` and `messages/ar.json`.
