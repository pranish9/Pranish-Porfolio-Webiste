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
.prt-hero .ea-name-first { font-size: 21.5cqw; }
.prt-hero .ea-name-last { font-size: 17cqw; }

/* Phones and tablets: the photo stands centred on a full-width panel, low enough that the hair clears TULADHAR */
@media not all and (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .prt-hero .ea-figure::after { width: 100%; }
  .prt-hero .ea-portrait { --prt-top: 15cqw; top: var(--prt-top); left: 0; right: 0; margin-inline: auto; height: calc(100% - var(--prt-top)); }
}
@media (min-width: 640px) and (not ((min-width: 1024px) and (min-aspect-ratio: 5/4))) {
  .prt-hero .ea-portrait { --prt-top: 18cqw; }
}

@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  /*
   * PRANISH is sized to end before the service card (at 250 units its H ran under it); it drops 40 units so its
   * baseline, and so the gap above TULADHAR, stays where the 250 unit size put it (caps are 0.727em: 182 to 142)
   */
  .prt-hero .ea-name-first {
    top: calc(var(--ea-top) + 40 * var(--ea-u) - 0.136em);
    font-size: calc(196 * var(--ea-u));
  }
  .prt-hero .ea-name-last { font-size: calc(185 * var(--ea-u)); }

  /*
   * The photo stands under TULADHAR instead of over it, so the whole name stays readable: its head starts 20 units
   * below the baseline. The cut-out's top 20.57% is transparent padding (303 of 1473px), hence the 0.7943.
   */
  .prt-hero .ea-canvas {
    --ea-portrait-h: calc((100cqh - var(--ea-last-base) - 20 * var(--ea-u)) / 0.7943);
  }
}
`

// Tells search engines who the site is about
const PROFILE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: site.name,
    url: site.url,
    image: `${site.url}/pranish-cutout.webp`,
    jobTitle: 'Full-stack developer and UI/UX designer',
    email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
    sameAs: site.socials.map(social => social.href)
  }
}

const SERVICES: NonNullable< EliasProps['books'] > = [
  {
    label: 'Service · most requested',
    title: 'Websites and Web Apps',
    coverLines: ['Websites', '& web', 'apps'],
    topics: ['Design', 'Build', 'SEO'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#19345C', spine: '#ff9f80' },
    chapter: 'What you get',
    chapterTitle: 'Pages that sell',
    text: 'A fast, mobile-first site that explains what you do in seconds and asks visitors to act: contact forms, WhatsApp and bookings wired straight to you.'
  },
  {
    label: 'Service I offer',
    title: 'UI/UX and Brand Design',
    coverLines: ['UI/UX', '& brand', 'design'],
    topics: ['Logo', 'Figma', 'Systems'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#19345C', spine: '#b4a6d8' },
    chapter: 'What you get',
    chapterTitle: 'Look like a company',
    text: 'A logo, colours and type that make a small business look established, and app screens people understand without a manual.'
  },
  {
    label: 'Service I offer',
    title: 'Full-Stack Development',
    coverLines: ['Full-', 'stack', 'builds'],
    topics: ['Frontend', 'Backend', 'Deploy'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#19345C', spine: '#8fb59a' },
    chapter: 'What you get',
    chapterTitle: 'One person, whole stack',
    text: 'Dashboards, logins, payments and APIs, designed, built and deployed by the same person, so nothing gets lost between teams.'
  },
  {
    label: 'Service · after launch',
    title: 'Care and Support',
    coverLines: ['Care', '& sup-', 'port'],
    topics: ['Fixes', 'Updates', 'Hosting'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#19345C', spine: '#a3c8de' },
    chapter: 'What you get',
    chapterTitle: 'Still here next month',
    text: `Every launch includes ${site.supportPeriod} of fixes. After that, a small monthly plan keeps your site updated, backed up and fast.`
  }
]

export default function Home() {
  return (
    <>
      <style>{NAME_FIT_CSS}</style>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_JSON_LD) }} />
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
          // Plain words first: visitors who are not in tech should know in one glance what this is and who it is for
          roles: ['Full-stack & DevOps engineer', 'Freelance website designer', 'Kathmandu, Nepal'],
          headline: ['I build websites', 'and apps for', 'your business.'],
          description:
            'For shops, clinics, schools and startups. I design it, build it and put it online, for one fixed price.',
          cta: { label: 'Get a free quote', href: '#contact' }
        }}
        // Cut out from Pictures/IMG_5394.JPG and padded at the top to the hero's 1072 x 1336 portrait shape
        portrait={{ src: '/pranish-cutout.webp', width: 1072, height: 1336, alt: 'Pranish Raj Tuladhar' }}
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
