'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function HeroSection() {
  const { t } = useLanguage()

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/55 to-espresso/75" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="font-body text-amber text-xs tracking-[0.4em] uppercase">
            {t.hero.badge}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-heading text-cream leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', fontWeight: 300, fontStyle: 'italic' }}
        >
          {t.hero.line1}<br />
          <span style={{ fontWeight: 600, fontStyle: 'normal' }}>{t.hero.line2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-body text-cream/75 text-lg leading-relaxed max-w-xl mx-auto mb-12 tracking-wide"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('#reservation')}
            className="cursor-pointer px-10 py-4 bg-ember text-cream font-body text-sm tracking-[0.18em] uppercase rounded transition-all duration-300 hover:bg-ember-dark hover:shadow-xl hover:shadow-ember/30 min-w-[200px]"
          >
            {t.hero.cta_reserve}
          </button>
          <button
            onClick={() => scrollTo('#story')}
            className="cursor-pointer px-10 py-4 border border-cream/50 text-cream font-body text-sm tracking-[0.18em] uppercase rounded transition-all duration-300 hover:border-amber hover:text-amber min-w-[200px]"
          >
            {t.hero.cta_story}
          </button>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        onClick={() => scrollTo('#story')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/60 hover:text-amber cursor-pointer transition-colors duration-300 flex flex-col items-center gap-2"
        aria-label="Scroll down"
      >
        <span className="font-body text-xs tracking-[0.2em] uppercase">{t.hero.scroll}</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  )
}
