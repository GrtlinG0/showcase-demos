import type { Metadata } from 'next'
import { Space_Grotesk, Work_Sans } from 'next/font/google'
import Providers from '@/components/Providers'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ironclad Construction Group | Commercial & Residential Builder · Dallas',
  description:
    'Award-winning general contractor serving Dallas–Fort Worth since 2003. Commercial construction, custom homes, and major renovations delivered on time and on budget.',
  keywords: ['construction', 'general contractor', 'Dallas', 'commercial construction', 'Ironclad'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${workSans.variable}`}>
      <body className="antialiased"><Providers>{children}</Providers></body>
    </html>
  )
}
