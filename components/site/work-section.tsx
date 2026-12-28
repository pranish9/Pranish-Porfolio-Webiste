import Image from 'next/image'
import { ArrowUpRight, Play } from 'lucide-react'
import { site } from '@/lib/site-config'

type Project = (typeof site.work)[number]

// Until a screenshot is added, the cover is the project name set large on its colour
export function ProjectCard({ project }: { project: Project }) {
  const link = project.live ?? project.figma ?? project.repo

  return (
    <article className='group relative flex flex-col gap-4'>
      <div
        className='relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl border border-(--prt-line) p-8'
        style={{ background: project.cover }}
      >
        {project.image ? (
          <Image src={project.image} alt={`${project.client}: ${project.what}`} fill sizes='(min-width: 768px) 33vw, 100vw' className='object-cover' />
        ) : (
          <p aria-hidden className='prt-display text-center text-[clamp(28px,3vw,44px)] text-balance transition-transform duration-500 group-hover:scale-105'>
            {project.client}
          </p>
        )}
      </div>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='rounded-full bg-(--prt-ink) px-3 py-1 text-[12px] font-semibold text-(--prt-page)'>{project.type}</span>
        {project.tech.map(t => (
          <span key={t} className='rounded-full border border-(--prt-line) px-3 py-1 text-[12px] font-medium text-(--prt-muted)'>
            {t}
          </span>
        ))}
      </div>
      <h3 className='text-[20px] font-semibold leading-snug'>
        {link ? (
          // The link covers the whole card so the cover is clickable too
          <a href={link} target='_blank' rel='noreferrer' className='inline-flex items-start gap-1 after:absolute after:inset-0'>
            {project.client}: {project.what}
            <ArrowUpRight aria-hidden className='mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
          </a>
        ) : (
          `${project.client}: ${project.what}`
        )}
      </h3>
      <p className='text-[15px] leading-relaxed text-(--prt-muted)'>{project.result}</p>
      {/* z-10 lifts these above the card-wide link */}
      {project.gallery && (
        <ul className='relative z-10 grid grid-cols-3 gap-2'>
          {project.gallery.map(shot => (
            <li key={shot.src}>
              <a href={shot.src} target='_blank' rel='noreferrer' className='relative block aspect-square overflow-hidden rounded-lg border border-(--prt-line) bg-white'>
                <Image src={shot.src} alt={shot.alt} fill sizes='120px' className='object-cover' />
              </a>
            </li>
          ))}
        </ul>
      )}
      {project.video && (
        <a href={project.video} target='_blank' rel='noreferrer' className='relative z-10 inline-flex w-fit items-center gap-2 text-[15px] font-semibold underline decoration-2 underline-offset-4'>
          <Play aria-hidden className='size-4' />
          Watch the demo video
        </a>
      )}
      {project.live && (
        <a href={project.live} target='_blank' rel='noreferrer' className='relative z-10 inline-flex w-fit items-center gap-2 text-[15px] font-semibold underline decoration-2 underline-offset-4'>
          Visit the live site
          <ArrowUpRight aria-hidden className='size-4' />
        </a>
      )}
      {project.live && project.repo && (
        <a href={project.repo} target='_blank' rel='noreferrer' className='relative z-10 inline-flex w-fit items-center gap-2 text-[15px] font-semibold underline decoration-2 underline-offset-4'>
          Code on GitHub
          <ArrowUpRight aria-hidden className='size-4' />
        </a>
      )}
      {project.figma && (
        <a href={project.figma} target='_blank' rel='noreferrer' className='relative z-10 inline-flex w-fit items-center gap-2 text-[15px] font-semibold underline decoration-2 underline-offset-4'>
          View the Figma design
          <ArrowUpRight aria-hidden className='size-4' />
        </a>
      )}
      {project.post && (
        <a href={project.post} target='_blank' rel='noreferrer' className='relative z-10 inline-flex w-fit items-center gap-2 text-[15px] font-semibold underline decoration-2 underline-offset-4'>
          Read the project post on LinkedIn
          <ArrowUpRight aria-hidden className='size-4' />
        </a>
      )}
    </article>
  )
}

export function WorkSection() {
  return (
    <section id='work' aria-labelledby='work-title' className='prt-sheet bg-(--prt-paper) py-24 lg:py-32'>
      <div className='prt-wrap flex flex-col gap-14'>
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <h2 id='work-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
            Recent work
          </h2>
          <a href='/work' className='text-[15px] font-semibold underline decoration-2 underline-offset-4'>
            See the full portfolio
          </a>
        </div>

        <div className='grid gap-x-8 gap-y-14 md:grid-cols-3'>
          {site.work.slice(0, 3).map(project => (
            <ProjectCard key={project.client} project={project} />
          ))}
        </div>

        {site.testimonial && (
          <figure className='flex flex-col gap-5 border-t border-(--prt-line) pt-12'>
            <blockquote className='prt-display max-w-[24ch] text-[clamp(28px,3.4vw,48px)] leading-[1.05]'>
              “{site.testimonial.quote}”
            </blockquote>
            <figcaption className='text-[15px] font-semibold text-(--prt-muted)'>{site.testimonial.author}</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
