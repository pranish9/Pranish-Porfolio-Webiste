import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowLeft, Download } from 'lucide-react'
import { SiteShell } from '@/components/site/site-shell'
import { ProjectCard } from '@/components/site/work-section'
import { SiteFooter, FloatingWhatsApp } from '@/components/site/site-footer'
import { HashScroll } from '@/components/site/hash-scroll'
import { site } from '@/lib/site-config'
import { metadata as root } from '../layout'

const title = 'Work and experience | Pranish Raj Tuladhar'
const description = 'Websites, web apps and full-stack projects by Pranish Raj Tuladhar, with work experience and CV.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...root.openGraph, title, description }
}

export default function WorkPage() {
  return (
    <SiteShell>
      <header className='prt-wrap flex items-center justify-between gap-6 py-6'>
        <a href='/' className='inline-flex items-center gap-2 text-[15px] font-semibold hover:underline'>
          <ArrowLeft aria-hidden className='size-4' />
          Home
        </a>
        <a href='/' className='prt-display text-[22px] uppercase text-(--prt-accent)'>
          Pranish
        </a>
        <a
          href='/#contact'
          className='rounded-full bg-(--prt-accent) px-5 py-2.5 text-[14px] font-semibold text-(--prt-page) transition-transform hover:-translate-y-0.5'
        >
          Start a project
        </a>
      </header>

      <nav aria-label='On this page' className='sticky top-0 z-30 border-y border-(--prt-line) bg-(--prt-page)/90 backdrop-blur'>
        <ul className='prt-wrap flex gap-6 overflow-x-auto py-3 text-[14px] font-semibold'>
          {[
            ['Projects', '#portfolio'],
            ['Experience', '#experience'],
            ['Certificates', '#certificates'],
            ['Skills', '#skills']
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} className='whitespace-nowrap text-(--prt-muted) hover:text-(--prt-ink)'>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        <section id='portfolio' aria-labelledby='portfolio-title' className='scroll-mt-12 prt-wrap flex flex-col gap-14 pt-12 pb-24 lg:pt-20 lg:pb-32'>
          <div className='flex flex-col gap-6'>
            <p className='text-[12px] font-semibold uppercase tracking-[0.2em] text-(--prt-muted)'>{site.name}</p>
            <h1 id='portfolio-title' className='prt-display text-[clamp(52px,9vw,140px)]'>
              Portfolio
            </h1>
            <p className='max-w-[52ch] text-[18px] leading-relaxed text-(--prt-muted)'>
              UI/UX case studies and full-stack builds, from company sites to payment platforms, AI tools and IoT. More on{' '}
              <a href='https://github.com/pranish9' target='_blank' rel='noreferrer' className='font-semibold text-(--prt-ink) underline underline-offset-4'>
                GitHub
              </a>
              .
            </p>
          </div>

          <div className='grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3'>
            {site.work.map(project => (
              <ProjectCard key={project.client} project={project} />
            ))}
          </div>
        </section>

        <section id='experience' aria-labelledby='experience-title' className='prt-sheet scroll-mt-12 bg-(--prt-paper) py-24 lg:py-32'>
          <dl className='prt-wrap mb-20 grid grid-cols-2 gap-x-8 gap-y-10 border-b border-(--prt-line) pb-16 lg:grid-cols-4'>
            {site.stats.map(stat => (
              <div key={stat.label} className='flex flex-col-reverse gap-2'>
                <dt className='text-[15px] font-medium text-(--prt-muted)'>{stat.label}</dt>
                <dd className='prt-display text-[clamp(44px,5vw,72px)] text-(--prt-accent)'>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className='prt-wrap grid gap-14 lg:grid-cols-[1fr_2fr]'>
            <div className='flex flex-col items-start gap-6'>
              <h2 id='experience-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
                Experience
              </h2>
              <div className='flex flex-wrap gap-3'>
                {site.cvs.map((cv, index) => (
                  <a
                    key={cv.href}
                    href={cv.href}
                    download
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-transform hover:-translate-y-0.5 ${
                      index === 0 ? 'bg-(--prt-accent) text-(--prt-page)' : 'border border-(--prt-ink) text-(--prt-ink)'
                    }`}
                  >
                    <Download aria-hidden className='size-4' />
                    {cv.label}
                  </a>
                ))}
              </div>
            </div>

            <ol className='flex flex-col'>
              {site.experience.map((item, index) => (
                <li
                  key={index}
                  className='grid gap-2 border-t border-(--prt-line) py-8 last:border-b sm:grid-cols-[180px_1fr] sm:gap-8'
                >
                  <p className='text-[14px] font-semibold text-(--prt-muted)'>{item.period}</p>
                  <div className='flex flex-col items-start gap-2'>
                    <span className='rounded-full border border-(--prt-line) px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-(--prt-muted)'>
                      {item.kind}
                    </span>
                    <h3 className='text-[22px] font-semibold leading-snug'>
                      {item.role} <span className='text-(--prt-muted)'>· {item.org}</span>
                    </h3>
                    <p className='max-w-[60ch] text-[15px] leading-relaxed text-(--prt-muted)'>{item.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id='certificates' aria-labelledby='certificates-title' className='scroll-mt-12 py-24 lg:py-32'>
          <div className='prt-wrap flex flex-col gap-14'>
            <h2 id='certificates-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
              Certificates
            </h2>
            <ul className='grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5'>
              {site.certificates.map(cert => (
                <li key={cert.image} className='flex flex-col gap-3'>
                  <a
                    href={cert.image}
                    target='_blank'
                    rel='noreferrer'
                    className='relative block aspect-[4/3] overflow-hidden rounded-lg border border-(--prt-line) bg-white transition-transform hover:-translate-y-0.5'
                  >
                    <Image src={cert.image} alt={`${cert.title} certificate`} fill sizes='(min-width: 1024px) 20vw, 50vw' className='object-contain p-2' />
                  </a>
                  <div className='flex flex-col gap-1'>
                    <h3 className='text-[15px] font-semibold leading-snug'>{cert.title}</h3>
                    <p className='text-[13px] leading-snug text-(--prt-muted)'>
                      {cert.issuer}
                      {cert.date && ` · ${cert.date}`}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id='skills' aria-labelledby='stack-title' className='scroll-mt-12 border-t border-(--prt-line) py-24 lg:py-32'>
          <div className='prt-wrap grid gap-14 lg:grid-cols-[1fr_2fr]'>
            <div className='flex flex-col gap-6'>
              <h2 id='stack-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
                Skills
              </h2>
              <p className='max-w-[36ch] text-[16px] leading-relaxed text-(--prt-muted)'>
                From the first wireframe to the deployed API, so your project never waits on a hand-off.
              </p>
            </div>

            <dl className='flex flex-col'>
              {site.stack.map(group => (
                <div key={group.area} className='grid gap-4 border-t border-(--prt-line) py-7 last:border-b sm:grid-cols-[180px_1fr] sm:gap-8'>
                  <dt className='text-[16px] font-semibold'>{group.area}</dt>
                  <dd className='flex flex-wrap gap-2'>
                    {group.tools.map(tool => (
                      <span key={tool} className='rounded-full border border-(--prt-line) px-3 py-1.5 text-[14px] font-medium text-(--prt-muted)'>
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
      <HashScroll />
    </SiteShell>
  )
}
