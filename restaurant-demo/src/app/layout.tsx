import type { Metadata } from 'next'
import { Cormorant_Garamond, Lato } from 'next/font/google'
import Providers from '@/components/Providers'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ember & Oak | Modern American Fine Dining · Chicago',
  description:
    'Where every meal tells a story. Award-winning modern American cuisine in the heart of Chicago, led by Executive Chef Marcus Cole.',
  keywords: ['fine dining', 'Chicago restaurant', 'modern American cuisine', 'Ember Oak'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lato.variable}`}>
      <body className="antialiased"><Providers>{children}</Providers></body>
    </html>
  )
}
