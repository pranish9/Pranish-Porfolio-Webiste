import { MessageCircle } from 'lucide-react'
import { site, whatsappLink } from '@/lib/site-config'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className='overflow-hidden bg-(--prt-ink) pb-10 text-[#C9D3E3]'>
      <div className='prt-wrap flex flex-col gap-10 border-t border-white/15 pt-14'>
        {/* The hero's giant name, echoed as the page's sign-off */}
        <p aria-hidden className='prt-signoff prt-display text-[clamp(52px,11vw,170px)] uppercase text-(--prt-accent-2)'>
          Pranish
          <br />
          <span className='text-(--prt-page)'>Tuladhar</span>
        </p>

        <div className='flex flex-wrap items-center justify-between gap-6 text-[14px]'>
          <p>
            © {year} {site.name}. Independent designer and full-stack developer.
          </p>
          <ul className='flex flex-wrap gap-6'>
            {site.socials.map(link => (
              <li key={link.label}>
                <a href={link.href} target='_blank' rel='noreferrer' className='font-semibold text-(--prt-page) hover:underline'>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href='/#contact'className='font-semibold text-(--prt-page) hover:underline'>
                Start a project
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

// A quick way to reach Pranish from anywhere on the page; shown only once a WhatsApp number is set
export function FloatingWhatsApp() {
  const href = whatsappLink('Hi Pranish, I have a project in mind.')

  if (!href) return null

  return (
    <a
      href={href}
      target='_blank'
      rel='noreferrer'
      className='fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#19345C] px-5 text-[15px] font-semibold text-[#F4F7FF] shadow-[0_10px_30px_-10px_rgb(25_52_92/0.6)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6'
      style={{ fontFamily: "'Figtree', ui-sans-serif, system-ui, sans-serif" }}
    >
      <MessageCircle aria-hidden className='size-5 text-[#70A9FF]' />
      Chat on WhatsApp
    </a>
  )
}
