import type { ReactNode } from 'react'

/**
 * The hero's palette, fonts and gutters for the sections below it. Muted text is a shade darker than the
 * hero's so body copy passes 4.5:1 on the cream page; the blue accent (trust, calm on the eyes) is used for fills and large type only.
 */
const SITE_CSS = `
.prt-site {
  --prt-page: #f5f7fb;
  --prt-paper: #eaeef6;
  --prt-ink: #0f1b3d;
  --prt-muted: #4f5a6e;
  --prt-accent: #1f47c0;
  /* The accent on the navy bands (process, footer), where the deep blue would disappear */
  --prt-accent-on-dark: #8ea8f5;
  --prt-line: rgb(15 27 61 / 0.14);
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
`

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className='prt-site'>
      <style>{SITE_CSS}</style>
      {children}
    </div>
  )
}
