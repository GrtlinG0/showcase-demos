'use client'

import { HardHat } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function Footer() {
  const { t } = useLanguage()
  const f = t.footer

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.cta, href: '#contact' },
  ]

  return (
    <footer className="bg-near-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-3 gap-10 border-b border-white/8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-orange flex items-center justify-center rounded">
                <HardHat size={17} className="text-steel" />
              </div>
              <div>
                <div className="font-heading text-lg font-bold">IRONCLAD</div>
                <div className="font-body text-[9px] tracking-[0.25em] text-orange-light uppercase -mt-0.5">{t.nav.subtitle}</div>
              </div>
            </div>
            <p className="font-body text-sm text-white/45 leading-relaxed max-w-xs mb-6">{f.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {f.badges.map((b) => <span key={b} className="font-body text-xs text-white/50 border border-white/10 px-3 py-1 rounded">{b}</span>)}
            </div>
          </div>
          <div>
            <div className="font-body text-xs tracking-[0.25em] uppercase text-orange font-semibold mb-5">{f.nav_label}</div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className="font-body text-sm text-white/50 hover:text-orange cursor-pointer transition-colors duration-200 text-left">
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="font-body text-xs tracking-[0.25em] uppercase text-orange font-semibold mb-5">{f.contact_label}</div>
            <div className="space-y-2 font-body text-sm text-white/50 mb-8">
              <p>8500 N. Central Expressway, Suite 1200</p>
              <p>Dallas, TX 75225</p>
              <p className="mt-4">(214) 555-8500</p>
              <p>projects@ironcladgroup.com</p>
              <p className="mt-4 text-xs">Mon–Fri 7:00am–5:30pm</p>
            </div>
          </div>
        </div>
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/25">&copy; {new Date().getFullYear()} Ironclad Construction Group LLC. {f.copyright}</p>
          <p className="font-body text-xs text-white/25">{f.license}</p>
        </div>
      </div>
    </footer>
  )
}
