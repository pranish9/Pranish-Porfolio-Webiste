'use client'

import { useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { site, whatsappLink } from '@/lib/site-config'

const SERVICES = ['Website', 'Web app', 'UI/UX design', 'Brand identity', 'Full-stack build', 'DevOps', 'Not sure yet']
// NPR ranges follow local project prices, not a straight conversion of the USD ones
const BUDGETS = {
  NPR: ['Under Rs 20,000', 'Rs 20,000 to 50,000', 'Rs 50,000 to 1.5 lakh', 'Rs 1.5 to 4 lakh', 'Rs 4 lakh+', 'Let’s discuss'],
  USD: ['Under $1k', '$1k to $3k', '$3k to $8k', '$8k+', 'Let’s discuss']
}
type Currency = keyof typeof BUDGETS
const TIMELINES = ['As soon as possible', 'In 1 to 2 months', 'I’m flexible']

type Channel = 'whatsapp' | 'email'

function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type='button'
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold transition-colors ${
        on
          ? 'border-(--prt-ink) bg-(--prt-ink) text-(--prt-page)'
          : 'border-[#7f899b] bg-white text-(--prt-ink) hover:border-(--prt-ink)'
      }`}
    >
      {label}
    </button>
  )
}

/**
 * The lead form. With no server to post to, it writes the inquiry into a WhatsApp message or an email and
 * opens it ready to send, so every lead lands in Pranish's inbox or chat. To collect leads in a database or
 * mailing tool later, replace send() with a fetch to your own API route.
 */
export function ContactSection() {
  const [services, setServices] = useState<string[]>(['Website'])
  const [currency, setCurrency] = useState<Currency>('NPR')
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')
  const [sentVia, setSentVia] = useState<Channel | null>(null)

  const canWhatsapp = Boolean(site.whatsapp)

  const toggleService = (label: string) =>
    setServices(current => (current.includes(label) ? current.filter(item => item !== label) : [...current, label]))

  const send = (channel: Channel) => {
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Add your name and a valid email so I can reply to you.')
      return
    }

    setError('')

    const message = [
      `Hi Pranish, I'm ${name.trim()}.`,
      `I need: ${services.length ? services.join(', ') : 'not sure yet'}.`,
      budget && `Budget: ${budget}.`,
      timeline && `Timeline: ${timeline}.`,
      details.trim() && `About my business: ${details.trim()}`,
      `You can reach me at ${email.trim()}.`
    ]
      .filter(Boolean)
      .join('\n')

    const url =
      channel === 'whatsapp'
        ? whatsappLink(message)
        : `mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry from ${name.trim()}`)}&body=${encodeURIComponent(message)}`

    if (url) window.open(url, '_blank', 'noopener')
    setSentVia(channel)
  }

  const fieldClass =
    'w-full rounded-lg border border-[#7f899b] bg-white px-4 text-[16px] text-(--prt-ink) placeholder:text-[#5f697b]'

  return (
    <section id='contact' aria-labelledby='contact-title' className='bg-(--prt-paper) py-24 lg:py-32'>
      <div className='prt-wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20'>
        <div className='flex flex-col gap-6'>
          <h2 id='contact-title' className='prt-display text-[clamp(44px,6vw,88px)]'>
            Tell me about your project.
          </h2>
          <p className='max-w-[36ch] text-[17px] leading-relaxed text-(--prt-muted)'>
            Answer a few quick questions. I reply within {site.replyTime} with next steps and a time for your free call.
          </p>
          <div className='flex flex-col gap-3 pt-2 text-[16px] font-semibold'>
            {canWhatsapp && (
              <a href={whatsappLink() ?? '#'} className='inline-flex w-fit items-center gap-3 hover:underline'>
                <MessageCircle aria-hidden className='size-5 text-(--prt-accent)' />
                Chat on WhatsApp
              </a>
            )}
            <a href={`mailto:${site.email}`} className='inline-flex w-fit items-center gap-3 hover:underline'>
              <Mail aria-hidden className='size-5 text-(--prt-accent)' />
              {site.email}
            </a>
          </div>
        </div>

        <div className='rounded-2xl border border-(--prt-line) bg-white p-6 text-(--prt-ink) sm:p-10'>
          {sentVia ? (
            <div role='status' className='flex flex-col items-start gap-4 py-6'>
              <h3 className='prt-display text-[36px]'>Almost done</h3>
              <p className='max-w-[44ch] text-[16px] leading-relaxed text-(--prt-muted)'>
                Your message is ready in {sentVia === 'whatsapp' ? 'WhatsApp' : 'your email app'}. Press send there, and
                I’ll reply to {email.trim()} within {site.replyTime}.
              </p>
              <button
                type='button'
                onClick={() => setSentVia(null)}
                className='mt-2 min-h-11 rounded-full border border-(--prt-ink) px-5 text-[15px] font-semibold'
              >
                Edit my answers
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={event => {
                event.preventDefault()
                send(canWhatsapp ? 'whatsapp' : 'email')
              }}
              className='flex flex-col gap-7'
            >
              <fieldset className='flex flex-col gap-3'>
                <legend className='mb-3 text-[15px] font-semibold'>
                  What do you need? <span className='font-normal text-(--prt-muted)'>Choose any</span>
                </legend>
                <div className='flex flex-wrap gap-2'>
                  {SERVICES.map(label => (
                    <Chip key={label} label={label} on={services.includes(label)} onClick={() => toggleService(label)} />
                  ))}
                </div>
              </fieldset>

              <fieldset>
                {/* Floated so the legend stays the fieldset's first child while sitting on one line with the switch */}
                <legend className='float-left mb-3 pt-2 text-[15px] font-semibold'>Budget</legend>
                <div className='mb-3 flex justify-end'>
                  <div role='group' aria-label='Currency' className='flex rounded-full border border-[#7f899b] p-0.5 text-[13px] font-semibold'>
                    {(Object.keys(BUDGETS) as Currency[]).map(code => (
                      <button
                        key={code}
                        type='button'
                        aria-pressed={currency === code}
                        onClick={() => {
                          setCurrency(code)
                          if (!BUDGETS[code].includes(budget)) setBudget('')
                        }}
                        className={`min-h-9 rounded-full px-3.5 transition-colors ${
                          currency === code ? 'bg-(--prt-ink) text-(--prt-page)' : 'text-(--prt-muted) hover:text-(--prt-ink)'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='clear-both flex flex-wrap gap-2'>
                  {BUDGETS[currency].map(label => (
                    <Chip key={label} label={label} on={budget === label} onClick={() => setBudget(budget === label ? '' : label)} />
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className='mb-3 text-[15px] font-semibold'>When do you want to launch?</legend>
                <div className='flex flex-wrap gap-2'>
                  {TIMELINES.map(label => (
                    <Chip
                      key={label}
                      label={label}
                      on={timeline === label}
                      onClick={() => setTimeline(timeline === label ? '' : label)}
                    />
                  ))}
                </div>
              </fieldset>

              <div className='grid gap-4 sm:grid-cols-2'>
                <label className='flex flex-col gap-2 text-[15px] font-semibold'>
                  Your name
                  <input
                    type='text'
                    autoComplete='name'
                    value={name}
                    onChange={event => setName(event.target.value)}
                    className={`${fieldClass} h-12`}
                  />
                </label>
                <label className='flex flex-col gap-2 text-[15px] font-semibold'>
                  Email
                  <input
                    type='email'
                    autoComplete='email'
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    className={`${fieldClass} h-12`}
                  />
                </label>
              </div>

              <label className='flex flex-col gap-2 text-[15px] font-semibold'>
                <span>
                  Tell me a little about your business <span className='font-normal text-(--prt-muted)'>(optional)</span>
                </span>
                <textarea
                  rows={4}
                  value={details}
                  onChange={event => setDetails(event.target.value)}
                  className={`${fieldClass} resize-y py-3 leading-relaxed`}
                />
              </label>

              {error && (
                <p role='alert' className='rounded-lg bg-[#fde3dd] px-4 py-3 text-[14px] font-semibold text-[#9b2412]'>
                  {error}
                </p>
              )}

              <div className='flex flex-wrap gap-3'>
                {canWhatsapp && (
                  <button
                    type='submit'
                    className='inline-flex min-h-13 items-center gap-2 rounded-full bg-(--prt-warm) px-6 text-[16px] font-bold text-(--prt-ink) transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-(--prt-warm-hover)'
                  >
                    <MessageCircle aria-hidden className='size-5' />
                    Send on WhatsApp
                  </button>
                )}
                <button
                  type={canWhatsapp ? 'button' : 'submit'}
                  onClick={canWhatsapp ? () => send('email') : undefined}
                  className={
                    canWhatsapp
                      ? 'inline-flex min-h-13 items-center gap-2 rounded-full border border-(--prt-ink) px-6 text-[16px] font-semibold'
                      : 'inline-flex min-h-13 items-center gap-2 rounded-full bg-(--prt-warm) px-6 text-[16px] font-bold text-(--prt-ink) transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-(--prt-warm-hover)'
                  }
                >
                  <Mail aria-hidden className='size-5' />
                  Send by email
                </button>
              </div>
              <p className='text-[13px] text-(--prt-muted)'>Your details are only used to reply to you.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
