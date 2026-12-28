import { site } from '@/lib/site-config'

const STEPS = [
  {
    title: 'Free 30-minute call',
    text: 'We talk about your business, your customers and what the site needs to do. You leave with honest advice, even if we don’t work together.'
  },
  {
    title: 'Fixed quote and plan',
    text: `A written scope, a fixed price and a launch date within ${site.quoteTime}. Work starts only when you approve it.`
  },
  {
    title: 'Design, then build',
    text: 'You approve the design before code is written, then watch it come together on a private preview link, updated every Friday.'
  },
  {
    title: 'Launch and support',
    text: `Your site goes live, you get every login and file, and ${site.supportPeriod} of fixes are included.`
  }
]

export function ProcessSection() {
  return (
    <section id='process' aria-labelledby='process-title' className='prt-sheet bg-(--prt-ink) py-24 text-(--prt-page) lg:py-32'>
      <div className='prt-wrap flex flex-col gap-16'>
        <h2 id='process-title' className='prt-display max-w-[16ch] text-[clamp(40px,5vw,72px)]'>
          From first message to launch in four steps.
        </h2>

        <ol className='grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10'>
          {STEPS.map((step, index) => (
            <li key={step.title} className='flex flex-col gap-4 border-t border-white/20 pt-6'>
              <span aria-hidden className='prt-display text-[56px] text-(--prt-accent-2)'>
                {index + 1}
              </span>
              <h3 className='text-[20px] font-semibold'>
                <span className='sr-only'>Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className='text-[15px] leading-relaxed text-[#C9D3E3]'>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
