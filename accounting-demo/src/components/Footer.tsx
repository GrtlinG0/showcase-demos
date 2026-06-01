'use client'

import { useLanguage } from '@/lib/language'

export default function Footer() {
  const { t } = useLanguage()
  const f = t.footer

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.cta, href: '#contact' },
  ]

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-4 gap-10 border-b border-white/8">
          <div className="md:col-span-2">
            <div className="font-heading text-xl font-bold text-white mb-1">Harrington & Associates</div>
            <div className="font-body text-xs text-gold font-semibold tracking-widest mb-5">CERTIFIED PUBLIC ACCOUNTANTS</div>
            <p className="font-body text-sm text-white/50 leading-relaxed max-w-sm mb-6">{f.tagline}</p>
            <div className="flex gap-3 flex-wrap">
              {f.badges.map((badge) => (
                <span key={badge} className="font-body text-xs text-white/60 border border-white/15 px-3 py-1 rounded">{badge}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="font-body text-xs tracking-[0.25em] uppercase text-gold font-semibold mb-5">{f.nav_label}</div>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className="block font-body text-sm text-white/55 hover:text-gold cursor-pointer transition-colors duration-200">
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="font-body text-xs tracking-[0.25em] uppercase text-gold font-semibold mb-5">{f.office_label}</div>
            <div className="space-y-2 font-body text-sm text-white/55 mb-6">
              <p>488 Madison Avenue, Suite 2800</p>
              <p>New York, NY 10022</p>
              <p className="mt-4">(212) 555-0488</p>
              <p>contact@harringtoncpa.com</p>
            </div>
          </div>
        </div>
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/25">&copy; {new Date().getFullYear()} Harrington & Associates CPA. {f.copyright}</p>
          <div className="flex gap-6">
            {f.legal.map((item) => (
              <a key={item} href="#" className="font-body text-xs text-white/25 hover:text-white/50 transition-colors duration-200">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
