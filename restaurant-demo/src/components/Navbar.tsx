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
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: t.nav.story, href: '#story' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.contact, href: '#contact' },
  ]

  const langBtn = (lang: 'en' | 'cs', label: string) => (
    <button
      key={lang}
      onClick={() => setLanguage(lang)}
      className={`cursor-pointer font-body text-xs transition-colors duration-200 ${
        language === lang
          ? scrolled ? 'text-espresso font-bold' : 'text-amber font-bold'
          : scrolled ? 'text-warm-gray' : 'text-cream/45'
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
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-sm border-b border-amber/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => scrollTo('#hero')}
              className="cursor-pointer group"
              aria-label="Ember & Oak home"
            >
              <div className="flex flex-col leading-none">
                <span className={`font-heading text-2xl font-semibold tracking-wider transition-colors duration-300 ${scrolled ? 'text-espresso' : 'text-cream'}`}>
                  EMBER & OAK
                </span>
                <span className={`font-body text-xs tracking-[0.25em] uppercase mt-0.5 transition-colors duration-300 ${scrolled ? 'text-warm-gray' : 'text-amber-light'}`}>
                  {t.nav.subtitle}
                </span>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`font-body text-sm tracking-[0.12em] uppercase cursor-pointer transition-colors duration-300 hover:text-amber ${scrolled ? 'text-charcoal' : 'text-cream/90'}`}
                >
                  {link.label}
                </button>
              ))}

              <div className={`flex items-center gap-1.5 border rounded px-2.5 py-1 transition-colors duration-300 ${scrolled ? 'border-amber/30' : 'border-cream/20'}`}>
                {langBtn('en', 'EN')}
                <span className={`text-xs ${scrolled ? 'text-amber/40' : 'text-cream/25'}`}>|</span>
                {langBtn('cs', 'CS')}
              </div>

              <button
                onClick={() => scrollTo('#reservation')}
                className="font-body text-sm tracking-[0.12em] uppercase cursor-pointer px-6 py-2.5 bg-ember text-cream rounded transition-all duration-300 hover:bg-ember-dark hover:shadow-lg"
              >
                {t.nav.reserve}
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 cursor-pointer transition-colors ${scrolled ? 'text-espresso' : 'text-cream'}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-espresso md:hidden"
          >
            <div className="flex flex-col h-full px-8 pt-28 pb-12 gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="font-heading text-3xl font-light text-cream/90 hover:text-amber text-left transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex items-center gap-4 mt-2">
                {['en', 'cs'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang as 'en' | 'cs')}
                    className={`font-body text-sm tracking-widest uppercase cursor-pointer transition-colors ${language === lang ? 'text-amber font-bold' : 'text-cream/40'}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="mt-auto">
                <button
                  onClick={() => scrollTo('#reservation')}
                  className="w-full py-4 bg-ember text-cream font-body text-sm tracking-[0.15em] uppercase rounded cursor-pointer"
                >
                  {t.nav.reserve}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
