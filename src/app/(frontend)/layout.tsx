import type { Metadata } from 'next'
import { cn } from '@/utilities/ui'
import { Inter, DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import React from 'react'

import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { ColorSchemeScript } from '@mantine/core'

import '@mantine/core/styles.css'
import '@mantine/carousel/styles.css'
import '@mantine/dates/styles.css'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const dmSansDisplay = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading-sans',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={cn(dmSans.variable, dmSansDisplay.variable, jakarta.variable, inter.variable)}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <ColorSchemeScript defaultColorScheme="dark" />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" sizes="180x180" />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL('https://scholarcrafted.com'),
  title: {
    default: 'ScholarCrafted | Journal, Book & Grant Editorial Studio',
    template: '%s | ScholarCrafted',
  },
  description:
    'Editorial and publication support for peer-reviewed journal articles, R&R revisions, university press books, edited handbooks, and research grants — 100% Track Changes, COPE-compliant, under strict NDA.',
  alternates: {
    canonical: 'https://scholarcrafted.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://scholarcrafted.com',
    siteName: 'ScholarCrafted',
    title: 'ScholarCrafted | Journal, Book & Grant Editorial Studio',
    description:
      'Editorial and publication support for peer-reviewed journal articles, R&R revisions, university press books, edited handbooks, and research grants — strict NDA & COPE-compliant.',
    images: [
      {
        url: 'https://scholarcrafted.com/images/og-scholarcrafted.jpg',
        width: 1200,
        height: 630,
        alt: 'ScholarCrafted — Journal, Book & Grant Editorial Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ScholarCrafted | Journal, Book & Grant Editorial Studio',
    description:
      'Editorial and publication support for peer-reviewed journal articles, R&R revisions, university press books, edited handbooks, and research grants.',
    images: ['https://scholarcrafted.com/images/og-scholarcrafted.jpg'],
  },
}
