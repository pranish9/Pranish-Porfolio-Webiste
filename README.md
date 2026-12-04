# Pranish Raj Tuladhar: studio website

A one-page site for a freelance designer and full-stack developer, built with Next.js 15, React 19,
TypeScript, Tailwind CSS v4 and the Elias hero component (shadcn structure).

## Run it

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build: `npm run build`, then `npm start`.

## Before going live

1. **Edit `lib/site-config.ts`.** Every [bracketed] value shows on the site until you replace it:
   email, WhatsApp number (digits only, country code first, e.g. `9779812345678`), prices, reply time,
   support period, payment methods, LinkedIn and GitHub links, projects and a real client quote.
   While `whatsapp` is empty, all WhatsApp buttons stay hidden and the form sends by email only.
2. **Edit the hero text in `app/page.tsx`:** the headline, the four service cards, the promises letter
   and the navbar status line.
3. **Optional portrait:** save a transparent cut-out photo (about 1072 x 1336, cropped at the waist) as
   `public/pranish-cutout.webp` and uncomment the `portrait` block in `app/page.tsx`.
4. **Project screenshots:** put them in `public/` and replace the striped placeholders in
   `components/site/work-section.tsx`.

## How the contact form works

There is no server. The form checks the name and email, writes the answers into a ready-made
WhatsApp message or email, and opens it on the visitor's device. The visitor presses send, and the
lead arrives in Pranish's chat or inbox. To store leads automatically instead, change `send()` in
`components/site/contact-section.tsx` to post to an API route with an email or form service.

## Structure

```
app/
  layout.tsx          fonts (Inter, Figtree, IBM Plex Mono) and page metadata
  page.tsx            the homepage: hero plus all sections
  globals.css         Tailwind import
components/
  ui/elias-author-hero.tsx   the hero component (shadcn path: components/ui)
  site/               services, work, process, comparison, FAQ, contact, footer
lib/
  site-config.ts      all business details in one place
  utils.ts            shadcn class helper
```

Components live in `components/ui` because that's where the shadcn CLI installs and looks for them,
and the `@/components/ui/...` imports depend on it.

## Deploy

Push the folder to GitHub and import it at vercel.com (free tier is enough), or run
`npm run build && npm start` on any Node host.
