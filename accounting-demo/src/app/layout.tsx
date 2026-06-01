import type { Metadata } from 'next'
import { Lexend } from 'next/font/google'
import { Source_Sans_3 } from 'next/font/google'
import Providers from '@/components/Providers'
import './globals.css'

const lexend = Lexend({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Harrington & Associates CPA | New York Tax & Accounting',
  description:
    'Trusted CPA firm serving businesses and individuals in New York since 1987. Expert tax planning, business accounting, audit services, and CFO advisory.',
  keywords: ['CPA', 'accounting', 'tax planning', 'New York', 'Harrington Associates'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${lexend.variable} ${sourceSans.variable}`}>
      <body className="antialiased"><Providers>{children}</Providers></body>
    </html>
  )
}
