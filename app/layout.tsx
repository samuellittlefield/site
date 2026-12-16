import type { Metadata } from 'next'
import { Newsreader, IBM_Plex_Mono, Schibsted_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif',
})

// Names and headlines (Story 3). Variable font, so no weight list needed.
const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-sans',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.samuellittlefield.com'),
  title: {
    default: 'Samuel Littlefield',
    template: '%s · Samuel Littlefield',
  },
  description:
    'An almanac for the slow and the sudden. Projects by Samuel Littlefield, product manager: federal energy permitting, residential electricity rates, election polling and live news.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
