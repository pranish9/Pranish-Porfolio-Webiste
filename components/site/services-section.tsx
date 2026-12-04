import { ArrowUpRight, Check } from 'lucide-react'
import { site } from '@/lib/site-config'

export function ServicesSection() {
  return (
    <section id='services' aria-labelledby='services-title' className='prt-wrap py-24 lg:py-32'>
      <div className='grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20'>
        <div className='flex flex-col gap-5 lg:sticky lg:top-10 lg:self-start'>
          <h2 id='services-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
            What I can build for you.
          </h2>
          <p className='max-w-[34ch] text-[17px] leading-relaxed text-(--prt-muted)'>
            Pick one or combine them. Most clients start with a brand and a website, then add a web app once the business
            needs it.
          </p>
          <a
            href='#contact'
            className='mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-(--prt-warm) px-6 py-3.5 text-[15px] font-semibold text-(--prt-ink) transition-colors hover:bg-(--prt-warm-hover)'
          >
            Get a fixed quote
            <ArrowUpRight aria-hidden className='size-4' />
          </a>
        </div>

        <ul className='border-b border-(--prt-line)'>
          {site.services.map(service => (
            <li
              key={service.name}
              className='grid gap-6 border-t border-(--prt-line) py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10'
            >
              <div className='flex flex-col gap-4'>
                <h3 className='prt-display text-[clamp(28px,3vw,40px)]'>{service.name}</h3>
                <p className='max-w-[52ch] text-[16px] leading-relaxed text-(--prt-muted)'>{service.summary}</p>
                <ul className='flex flex-col gap-2.5 pt-1 text-[15px]'>
                  {service.includes.map(item => (
                    <li key={item} className='flex items-start gap-2.5'>
                      <Check aria-hidden className='mt-0.5 size-4 shrink-0 text-(--prt-ink)' strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className='text-[14px] text-(--prt-muted) sm:text-right'>
                From
                <span className='block text-[24px] font-semibold text-(--prt-ink)'>{service.price.npr}</span>
                <span className='mt-1 block'>or {service.price.usd} international</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
