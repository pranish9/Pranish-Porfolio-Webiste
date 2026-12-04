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
 * The hero's "books" are used as service cards and the "letter to tomorrow" as client promises.
 * Replace every [bracketed] value with real details before going live.
 */

// "PRANISH" and "TULADHAR" are longer than the demo's "ELIAS" and "MONROE", so the giant name is set a size smaller
const NAME_FIT_CSS = `
.prt-hero .ea-name-first { font-size: 22cqw; }
.prt-hero .ea-name-last { font-size: 18cqw; }

/*
 * Desktop composition without a portrait (the design leaves a gap for one in the middle): PRANISH ends before
 * the service card instead of running under it, TULADHAR starts clear of the intro column, and the promise
 * letter moves left into the space the portrait would take, so the two sides carry equal weight.
 * Revisit these if a portrait is added.
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .prt-hero .ea-name-first { font-size: calc(196 * var(--ea-u)); }
  .prt-hero .ea-name-last { font-size: calc(172 * var(--ea-u)); }
  /*
   * Line positions follow the smaller name (Inter's caps are 0.727em: PRANISH 142 units, TULADHAR 125). The
   * service card is shortened to 170 units so it and its caption end above TULADHAR.
   */
  .prt-hero .ea-canvas {
    --ea-last-top: calc(var(--ea-top) + 214 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 339 * var(--ea-u));
  }
  .prt-hero .ea-book-frame { height: calc(170 * var(--ea-u)); }
  .prt-hero .ea-pad { left: calc(330 * var(--ea-u)); width: calc(100% - 330 * var(--ea-u)); }
  .prt-hero .ea-pad-inner { max-width: calc(640 * var(--ea-u)); margin-inline: auto; padding-left: calc(18 * var(--ea-u)); }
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
