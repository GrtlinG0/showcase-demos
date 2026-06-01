'use client'

import { Instagram, Facebook, Twitter } from 'lucide-react'
import { useLanguage } from '@/lib/language'

const socialLinks = [
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Facebook, label: 'Facebook', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
]

export default function Footer() {
  const { t } = useLanguage()

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  const navLinks = [
    { label: t.nav.story, href: '#story' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.contact, href: '#contact' },
  ]

  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-3 gap-12 border-b border-cream/10">
          <div>
            <div className="font-heading text-2xl tracking-wider mb-2">EMBER & OAK</div>
            <div className="font-body text-xs tracking-[0.25em] text-amber uppercase mb-6">{t.footer.subtitle}</div>
            <p className="font-body text-sm text-cream/50 leading-relaxed max-w-xs">{t.footer.tagline}</p>
          </div>
          <div>
            <div className="font-body text-xs tracking-[0.25em] uppercase text-amber mb-6">{t.footer.nav_label}</div>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className="block font-body text-sm text-cream/60 hover:text-amber cursor-pointer transition-colors duration-200">
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="font-body text-xs tracking-[0.25em] uppercase text-amber mb-6">{t.footer.visit_label}</div>
            <div className="space-y-2 font-body text-sm text-cream/60 mb-8">
              <p>147 West Randolph Street</p>
              <p>Chicago, IL 60601</p>
              <p className="mt-4">(312) 555-0147</p>
              <p>reservations@emberandoak.com</p>
            </div>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} className="w-9 h-9 border border-cream/20 rounded flex items-center justify-center text-cream/50 hover:border-amber hover:text-amber transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream/30">&copy; {new Date().getFullYear()} Ember & Oak. {t.footer.copyright}</p>
          <p className="font-body text-xs text-cream/30">147 W Randolph St · Chicago, IL · {t.footer.hours}</p>
        </div>
      </div>
    </footer>
  )
}
