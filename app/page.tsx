import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { SiteShell } from '@/components/site/site-shell'
import { ServicesSection } from '@/components/site/services-section'
import { WorkSection } from '@/components/site/work-section'
import { ProcessSection } from '@/components/site/process-section'
import { ComparisonSection } from '@/components/site/comparison-section'
import { FaqSection } from '@/components/site/faq-section'
import { ContactSection } from '@/components/site/contact-section'
import { SiteFooter, FloatingWhatsApp } from '@/components/site/site-footer'
import { site, whatsappLink } from '@/lib/site-config'

/**
 * Pranish Raj Tuladhar: freelance studio homepage built on the Elias hero.
 * The hero's "books" (service cards) and "letter" (client promises) are configured below but hidden by
 * NAME_FIT_CSS to keep the hero calm; remove those display:none rules to bring them back.
 * Replace every [bracketed] value with real details before going live.
 */

/*
 * A calm hero: the name is one navy block (a screen-wide field of saturated blue tired the eyes; blue stays for
 * small accents), and the rotating service card and typing promise letter are left out, since the Services
 * section and the promises below already carry them. "PRANISH" and "TULADHAR" are longer than the demo's
 * "ELIAS" and "MONROE", so the giant name is set a size smaller.
 */
const NAME_FIT_CSS = `
.prt-hero .ea-name-first.text-ea-accent,
.prt-hero .ea-ink-first { color: var(--color-ea-ink); }
/* The complementary orange marks the actions: the contact button's disc, the availability dot and the intro rule */
.prt-hero .ea-cta-mark { background: var(--prt-warm); color: var(--color-ea-ink); }
.prt-hero .ea-nav-status-dot,
.prt-hero .ea-nav-status-dot::after,
.prt-hero .ea-intro-rule { background: var(--prt-warm); }
.prt-hero .ea-book,
.prt-hero .ea-pad,
.prt-hero .ea-figure::after { display: none !important; }

.prt-hero .ea-name-first { font-size: 22cqw; }
.prt-hero .ea-name-last { font-size: 18cqw; }

/*
 * Desktop: with the card gone PRANISH can run wide again; TULADHAR stays small enough to start clear of the
 * intro column. Line positions follow Inter's 0.727em caps (PRANISH 182 units, a 46 unit gap, TULADHAR 125).
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .prt-hero .ea-name-first { font-size: calc(250 * var(--ea-u)); }
  .prt-hero .ea-name-last { font-size: calc(172 * var(--ea-u)); }
  .prt-hero .ea-canvas {
    --ea-last-top: calc(var(--ea-top) + 228 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 353 * var(--ea-u));
  }
}
`

const SERVICES: NonNullable< EliasProps['books'] > = [
  {
    label: 'Most requested',
    title: 'Websites and Web Apps',
    coverLines: ['Websites', '& web', 'apps'],
    topics: ['Design', 'Build', 'SEO'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#0f1b3d', spine: '#ff9f80' },
    chapter: 'What you get',
    chapterTitle: 'Pages that sell',
    text: 'A fast, mobile-first site that explains what you do in seconds and asks visitors to act: contact forms, WhatsApp and bookings wired straight to you.'
  },
  {
    label: 'Also offered',
    title: 'UI/UX and Brand Design',
    coverLines: ['UI/UX', '& brand', 'design'],
    topics: ['Logo', 'Figma', 'Systems'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#0f1b3d', spine: '#b4a6d8' },
    chapter: 'What you get',
    chapterTitle: 'Look like a company',
    text: 'A logo, colours and type that make a small business look established, and app screens people understand without a manual.'
  },
  {
    label: 'Also offered',
    title: 'Full-Stack Development',
    coverLines: ['Full-', 'stack', 'builds'],
    topics: ['Frontend', 'Backend', 'Deploy'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#0f1b3d', spine: '#8fb59a' },
    chapter: 'What you get',
    chapterTitle: 'One person, whole stack',
    text: 'Dashboards, logins, payments and APIs, designed, built and deployed by the same person, so nothing gets lost between teams.'
  },
  {
    label: 'After launch',
    title: 'Care and Support',
    coverLines: ['Care', '& sup-', 'port'],
    topics: ['Fixes', 'Updates', 'Hosting'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#0f1b3d', spine: '#a3c8de' },
    chapter: 'What you get',
    chapterTitle: 'Still here next month',
    text: `Every launch includes ${site.supportPeriod} of fixes. After that, a small monthly plan keeps your site updated, backed up and fast.`
  }
]

export default function Home() {
  return (
    <>
      <style>{NAME_FIT_CSS}</style>
      <Elias
        className='prt-hero'
        brand={{ name: 'Pranish', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Work', href: '#work' },
            { label: 'Experience', href: '/work#experience' }
          ],
          right: [
            { label: 'Services', href: '#services' },
            { label: 'Process', href: '#process' }
          ]
        }}
        navCta={{ label: 'Start a project', href: '#contact' }}
        navDownloads={site.cvs}
        navStatus={{ label: 'Taking projects', detail: 'January 2027' }}
        name={{ first: 'Pranish', last: 'Tuladhar' }}
        intro={{
          roles: ['Pranish Raj Tuladhar', 'UI/UX Designer', 'DevOps Engineer', 'Full-stack Engineer', 'Freelance'],
          headline: ['Websites and apps', 'that turn visitors', 'into clients.'],
          description:
            'I design and build websites, web apps and brands. You work with me directly, with a fixed quote and weekly updates.'
        }}
        /**
         * Add Pranish's photo here: a transparent PNG or WebP cut out at the waist (about 1072 x 1336),
         * saved as /public/pranish-cutout.webp
         *
         * portrait={{
         *   src: '/pranish-cutout.webp',
         *   width: 1072,
         *   height: 1336,
         *   alt: 'Pranish Raj Tuladhar'
         * }}
         */
        books={SERVICES}
        bookCard={{ href: '#services', open: 'Open', close: 'Close and show the next service', folio: 'PRT' }}
        letter={{
          eyebrow: 'My promise to every client',
          greeting: 'Dear client,',
          stamp: 'Signed & sent',
          postmark: 'Promise',
          seal: 'P',
          sealing: 'Sealed for your project',
          messages: [
            'You get a fixed quote in writing before any work starts.',
            'Every Friday you see exactly what is done and what is next.',
            'Your domain, hosting and code are yours from day one.',
            `I reply to every message within ${site.replyTime}.`
          ],
          counter: 'Promise'
        }}
        socialLinks={[
          ...site.socials,
          ...(whatsappLink() ? [{ label: 'WhatsApp', href: whatsappLink() as string }] : [])
        ]}
        motion={{ cursor: { readLabel: 'Open' } }}
      />

      <SiteShell>
        <ServicesSection />
        <WorkSection />
        <ProcessSection />
        <ComparisonSection />
        <FaqSection />
        <ContactSection />
        <SiteFooter />
      </SiteShell>
      <FloatingWhatsApp />
    </>
  )
}
