import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { site } from '@/lib/site-config'
import './globals.css'

export const metadata: Metadata = {
  // Share images need absolute URLs
  metadataBase: new URL(site.url),
  // './' resolves to each page's own address, so the www copy counts as the same page
  alternates: { canonical: './' },
  title: 'Pranish Raj Tuladhar | Websites, web apps and brands',
  description:
    'Independent designer and full-stack developer. Websites, web apps and brand design with a fixed quote and weekly progress updates.',
  openGraph: {
    title: 'Pranish Raj Tuladhar | Websites, web apps and brands',
    description: 'Websites and apps that win you clients. Fixed quote, weekly updates, code you own.',
    type: 'website',
    // The hero at 1200x630, so link previews show it instead of the first project image
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Pranish Raj Tuladhar: websites and apps that turn visitors into clients' }]
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <head>
        {/* The hero's fonts: Inter 900, Figtree 300-600, IBM Plex Mono 400 */}
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='' />
        <link
          rel='stylesheet'
          href='https://fonts.googleapis.com/css2?family=Figtree:wght@300..600&family=IBM+Plex+Mono&family=Inter:wght@900&display=swap'
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
