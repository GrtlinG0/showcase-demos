'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, t, setLanguage } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.faq, href: '#faq' },
  ]

  const langBtn = (lang: 'en' | 'cs', label: string) => (
    <button
      key={lang}
      onClick={() => setLanguage(lang)}
      className={`cursor-pointer font-body text-xs font-semibold transition-colors duration-200 ${
        language === lang
          ? scrolled ? 'text-navy' : 'text-gold'
          : scrolled ? 'text-mist' : 'text-white/40'
      }`}
    >
      {label}
    </button>
  )

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled ? 'bg-white/98 backdrop-blur-md shadow-sm border-b border-slate-mid' : 'bg-navy'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">
            <button onClick={() => scrollTo('#hero')} className="cursor-pointer" aria-label="Harrington & Associates home">
              <div className="flex items-baseline gap-2">
                <span className={`font-heading text-xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-white'}`}>
                  Harrington & Associates
                </span>
                <span className={`font-body text-xs font-semibold tracking-widest transition-colors duration-300 ${scrolled ? 'text-gold' : 'text-gold-light'}`}>
                  CPA
                </span>
              </div>
              <div className={`font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${scrolled ? 'text-mist' : 'text-white/50'}`}>
                {t.nav.subtitle}
              </div>
            </button>

            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className={`font-body text-sm font-semibold cursor-pointer transition-colors duration-300 hover:text-gold ${scrolled ? 'text-charcoal' : 'text-white/85'}`}>
                  {link.label}
                </button>
              ))}

              <div className={`flex items-center gap-1.5 border rounded px-2.5 py-1 transition-colors duration-300 ${scrolled ? 'border-navy/20' : 'border-white/15'}`}>
                {langBtn('en', 'EN')}
                <span className={`text-xs ${scrolled ? 'text-mist/40' : 'text-white/20'}`}>|</span>
                {langBtn('cs', 'CS')}
              </div>

              <button onClick={() => scrollTo('#contact')} className={`cursor-pointer font-body text-sm font-semibold px-6 py-2.5 rounded transition-all duration-300 ${scrolled ? 'bg-navy text-white hover:bg-navy-mid' : 'bg-gold text-navy hover:bg-gold-light'}`}>
                {t.nav.cta}
              </button>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden p-2 cursor-pointer transition-colors ${scrolled ? 'text-navy' : 'text-white'}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 bg-navy md:hidden pt-20">
            <div className="flex flex-col px-8 pt-8 gap-6">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className="font-heading text-2xl text-white/85 hover:text-gold text-left cursor-pointer transition-colors border-b border-white/10 pb-6">
                  {link.label}
                </button>
              ))}
              <div className="flex items-center gap-4 mt-2">
                {(['en', 'cs'] as const).map((lang) => (
                  <button key={lang} onClick={() => setLanguage(lang)} className={`font-body text-sm tracking-widest uppercase cursor-pointer transition-colors ${language === lang ? 'text-gold font-bold' : 'text-white/40'}`}>
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <button onClick={() => scrollTo('#contact')} className="mt-4 py-4 bg-gold text-navy font-body text-sm font-bold tracking-wider rounded cursor-pointer">
                {t.nav.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
