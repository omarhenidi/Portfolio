# Omar Henidi Portfolio

Personal site for **Omar Henidi — عمر هنيدي**, CEO & Founder of Inovara, Co-Founder of Oraixen, and entrepreneur.

## Stack

- Next.js 15 (App Router, static export)
- TypeScript
- Tailwind CSS
- Lucide React

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Set values in `.env` before building for production.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Yes | Production URL, e.g. `https://omarhenidi.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | Google Analytics ID (leave empty to disable) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No | Google Search Console verification code |
| `NEXT_PUBLIC_CONTACTS_API_URL` | No | Contact form API (defaults to Inovara contacts endpoint) |

## Production deploy

```bash
npm run build
```

Upload the entire **`out/`** folder to your web server (cPanel, nginx, Apache, etc.).

- Entry point: `out/index.html`
- Sitemap: `out/sitemap.xml`
- Apache: `public/.htaccess` is included in `out/` on export

The contact form posts to the Inovara contacts API (`NEXT_PUBLIC_CONTACTS_API_URL`).

### Pre-deploy checklist

1. Set `NEXT_PUBLIC_SITE_URL` to your live domain
2. Add GA and Search Console IDs in `.env` if needed
3. Run `npm run build` and upload `out/`
4. Submit `https://your-domain.com/sitemap.xml` in Google Search Console
5. Validate structured data: [Google Rich Results Test](https://search.google.com/test/rich-results)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development |
| `npm run build` | Static export to `out/` |
| `npm run clean` | Remove `.next/` and `out/` |
| `npm run lint` | ESLint |

## Features

- SEO: metadata, Open Graph, Twitter cards, Person JSON-LD in `<head>`
- Dynamic sitemap, robots.txt, and web manifest
- Contact form via Inovara contacts API
- Static export for fast, lightweight hosting
