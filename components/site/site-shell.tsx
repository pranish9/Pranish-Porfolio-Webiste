import type { ReactNode } from 'react'

/**
 * The hero's palette, fonts and gutters for the sections below it. Muted text is a shade darker than the
 * hero's so body copy passes 4.5:1 on the cream page; the orange is used for fills and large type only.
 */
const SITE_CSS = `
.prt-site {
  --prt-page: #F4F7FF;
  --prt-paper: #E7EEFC;
  --prt-ink: #19345C;
  --prt-muted: #4A5F80;
  --prt-accent: #1455D9;
  /* The secondary blue: the accent on the navy bands (process, contact, footer), where the main blue would disappear */
  --prt-accent-2: #70A9FF;
  --prt-line: rgb(25 52 92 / 0.14);
  background: var(--prt-page);
  color: var(--prt-ink);
  font-family: 'Figtree', ui-sans-serif, system-ui, sans-serif;
}
.prt-display {
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
  font-weight: 900;
  letter-spacing: -0.035em;
  line-height: 0.95;
}
.prt-wrap { width: min(100% - 32px, 1440px); margin-inline: auto; }
@media (min-width: 640px) { .prt-wrap { width: min(100% - 48px, 1440px); } }
@media (min-width: 1024px) { .prt-wrap { width: min(100% - 80px, 1440px); } }
.prt-site :is(a, button, input, textarea, summary):focus-visible {
  outline: 2px solid var(--prt-accent);
  outline-offset: 3px;
}
.prt-faq summary { list-style: none; }
.prt-faq summary::-webkit-details-marker { display: none; }
.prt-faq-icon { transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.prt-faq details[open] .prt-faq-icon { transform: rotate(45deg); }
@media (prefers-reduced-motion: reduce) { .prt-faq-icon { transition: none; } }

/*
 * Section transitions: each band slides over the one before it like a sheet, and squares its corners as it settles.
 * Tied to the scroll in CSS only; browsers without scroll timelines, and reduced motion, get the plain page.
 */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .prt-site :is(section, footer) { view-timeline: --prt-section; }
    .prt-sheet {
      position: relative;
      z-index: 1;
      margin-top: -40px;
      animation: prt-sheet linear both;
      animation-timeline: --prt-section;
      animation-range: entry 0% entry 100%;
    }
    /* The covered section lags behind; 50px plus the 40px overlap stays inside its 96px bottom padding */
    section:has(+ .prt-sheet) > * {
      animation: prt-lag linear both;
      animation-timeline: --prt-section;
      animation-range: exit 0% exit 100%;
    }
    .prt-site section h2 {
      animation: prt-heading ease-out both;
      animation-timeline: view();
      animation-range: entry 40% cover 38%;
    }
    .prt-signoff {
      animation: prt-signoff ease-out both;
      animation-timeline: --prt-section;
      animation-range: entry 15% entry 100%;
    }
  }
}
@keyframes prt-sheet {
  from { clip-path: inset(0 round clamp(32px, 6vw, 88px) clamp(32px, 6vw, 88px) 0 0); }
  to { clip-path: inset(0 round 0 0 0 0); }
}
@keyframes prt-lag { to { transform: translateY(50px); } }
@keyframes prt-heading {
  from { clip-path: inset(-10% -5% 100% -5%); transform: translateY(70%); }
  to { clip-path: inset(-10% -5% -20% -5%); transform: none; }
}
@keyframes prt-signoff {
  from { clip-path: inset(-10% -5% 100% -5%); transform: translateY(60%); }
  to { clip-path: inset(-10% -5% -10% -5%); transform: none; }
}
`

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className='prt-site'>
      <style>{SITE_CSS}</style>
      {children}
    </div>
  )
}
