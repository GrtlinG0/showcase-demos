'use client'

import { useState, useEffect } from 'react'
import { Menu, X, HardHat } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, t, setLanguage } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.faq, href: '#faq' },
  ]

  const langBtn = (lang: 'en' | 'cs', label: string) => (
    <button key={lang} onClick={() => setLanguage(lang)}
      className={`cursor-pointer font-body text-xs font-medium transition-colors duration-200 ${
        language === lang
          ? scrolled ? 'text-steel font-bold' : 'text-orange font-bold'
          : scrolled ? 'text-fog' : 'text-white/40'
      }`}
    >{label}</button>
  )

  return (
    <>
      <motion.nav initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/97 backdrop-blur-md shadow-md border-b border-concrete-mid' : 'bg-steel'}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">
            <button onClick={() => scrollTo('#hero')} className="cursor-pointer flex items-center gap-3" aria-label="Ironclad Construction Group home">
              <div className={`w-9 h-9 flex items-center justify-center rounded transition-colors duration-300 ${scrolled ? 'bg-steel' : 'bg-orange'}`}>
                <HardHat size={17} className="text-white" />
              </div>
              <div>
                <div className={`font-heading text-lg font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-steel' : 'text-white'}`}>IRONCLAD</div>
                <div className={`font-body text-[9px] tracking-[0.25em] uppercase -mt-0.5 transition-colors duration-300 ${scrolled ? 'text-fog' : 'text-orange-light'}`}>{t.nav.subtitle}</div>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className={`font-body text-sm font-medium cursor-pointer transition-colors duration-300 hover:text-orange ${scrolled ? 'text-iron' : 'text-white/80'}`}>
                  {link.label}
                </button>
              ))}
              <div className={`flex items-center gap-1.5 border rounded px-2.5 py-1 transition-colors duration-300 ${scrolled ? 'border-orange/25' : 'border-white/15'}`}>
                {langBtn('en', 'EN')}
                <span className={`text-xs ${scrolled ? 'text-fog/40' : 'text-white/20'}`}>|</span>
                {langBtn('cs', 'CS')}
              </div>
              <button onClick={() => scrollTo('#contact')} className="cursor-pointer font-heading text-sm font-bold px-6 py-2.5 bg-orange text-steel rounded hover:bg-orange-dark transition-all duration-300 hover:shadow-lg hover:shadow-orange/25">
                {t.nav.cta}
              </button>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden p-2 cursor-pointer transition-colors ${scrolled ? 'text-steel' : 'text-white'}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ duration: 0.3 }} className="fixed inset-0 z-40 bg-steel md:hidden">
            <div className="flex flex-col h-full px-8 pt-24 pb-12 gap-8">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className="font-heading text-3xl font-bold text-white/85 hover:text-orange text-left cursor-pointer transition-colors border-b border-white/10 pb-8">
                  {link.label}
                </button>
              ))}
              <div className="flex items-center gap-4 mt-2">
                {(['en', 'cs'] as const).map((lang) => (
                  <button key={lang} onClick={() => setLanguage(lang)} className={`font-body text-sm tracking-widest uppercase cursor-pointer transition-colors ${language === lang ? 'text-orange font-bold' : 'text-white/40'}`}>
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="mt-auto">
                <button onClick={() => scrollTo('#contact')} className="w-full py-4 bg-orange text-steel font-heading text-sm font-bold tracking-wide rounded cursor-pointer">
                  {t.nav.cta}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
