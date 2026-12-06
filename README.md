# Maa Kali Packers and Movers

One-page Next.js (App Router, TypeScript) website. Phone / WhatsApp: 9582780672.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy

Push to GitHub and import the repo in Vercel - no extra settings needed.

## Edit content

- Phone number: `app/page.tsx` (`PHONE_DISPLAY`, `PHONE_TEL`, `WA_LINK`) and `components/QuoteForm.tsx` (`WHATSAPP_NUMBER`)
- Services, steps, reasons: arrays at the top of `app/page.tsx`
- Colors: CSS variables at the top of `app/globals.css`
