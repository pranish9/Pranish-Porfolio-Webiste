import { site } from '@/lib/site-config'

const ROWS = [
  ['Who you talk to', 'An account manager', 'The designer and developer'],
  ['Price', 'Estimates that grow', 'Fixed before work starts'],
  ['Progress', 'When you chase it', 'A preview link, every Friday'],
  ['After launch', 'A paid retainer', `${site.supportPeriod} of fixes included`],
  ['Code and accounts', 'Often kept by the agency', 'Yours, from day one']
]

export function ComparisonSection() {
  return (
    <section aria-labelledby='compare-title' className='prt-sheet bg-(--prt-page) py-24 lg:py-32'>
      <div className='prt-wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20'>
        <div className='flex flex-col gap-5'>
          <h2 id='compare-title' className='prt-display text-[clamp(40px,5vw,72px)]'>
            Agency quality, without the layers.
          </h2>
          <p className='max-w-[34ch] text-[17px] leading-relaxed text-(--prt-muted)'>
            The person on your first call is the person who designs and writes your code.
          </p>
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full min-w-[520px] border-collapse text-left text-[16px]'>
            <thead>
              <tr className='text-[14px] text-(--prt-muted)'>
                <th scope='col' className='pb-4 font-semibold'>
                  <span className='sr-only'>Topic</span>
                </th>
                <th scope='col' className='pb-4 font-semibold'>
                  Typical agency
                </th>
                <th scope='col' className='pb-4 font-semibold text-(--prt-ink)'>
                  Working with Pranish
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([topic, agency, pranish]) => (
                <tr key={topic} className='border-t border-(--prt-line)'>
                  <th scope='row' className='py-5 pr-6 font-semibold'>
                    {topic}
                  </th>
                  <td className='py-5 pr-6 text-(--prt-muted)'>{agency}</td>
                  <td className='py-5 font-semibold'>
                    <span className='mr-2 inline-block size-2 rounded-full bg-(--prt-accent) align-middle' aria-hidden />
                    {pranish}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
