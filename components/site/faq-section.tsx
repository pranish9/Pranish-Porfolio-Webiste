import { Plus } from 'lucide-react'
import { site } from '@/lib/site-config'

// Native <details> elements: keyboard and screen-reader friendly, and no client JavaScript needed
export function FaqSection() {
  return (
    <section id='faq' aria-labelledby='faq-title' className='prt-faq border-t border-(--prt-line) py-24 lg:py-32'>
      <div className='prt-wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20'>
        <h2 id='faq-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
          Questions clients ask first
        </h2>

        <div className='border-b border-(--prt-line)'>
          {site.faqs.map((faq, index) => (
            <details key={faq.q} className='group border-t border-(--prt-line)' open={index === 0}>
              <summary className='flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-[19px] font-semibold'>
                {faq.q}
                <span
                  aria-hidden
                  className='prt-faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-(--prt-paper) group-open:bg-(--prt-accent) group-open:text-(--prt-page)'
                >
                  <Plus className='size-4' strokeWidth={2.5} />
                </span>
              </summary>
              <p className='max-w-[60ch] pb-6 pr-12 text-[16px] leading-relaxed text-(--prt-muted)'>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
