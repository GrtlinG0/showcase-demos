'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function HeroSection() {
  const { t } = useLanguage()
  const h = t.hero
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center 30%' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-near-black/90 via-steel/80 to-steel/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 pb-20">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex items-center gap-3 mb-8">
            <div className="w-10 h-0.5 bg-orange" />
            <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{h.badge}</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }} className="section-heading text-white mb-8" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 700 }}>
            {h.line1}<br /><span className="text-orange">{h.line2}</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="font-body text-white/70 text-xl leading-relaxed mb-10 max-w-2xl">
            {h.description}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.65 }} className="flex flex-col gap-3 mb-12">
            {h.trust.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <CheckCircle size={15} className="text-orange shrink-0" />
                <span className="font-body text-sm text-white/70">{point}</span>
              </div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8 }} className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => scrollTo('#contact')} className="cursor-pointer flex items-center justify-center gap-2 px-8 py-4 bg-orange text-steel font-heading text-sm font-bold tracking-wide rounded hover:bg-orange-dark transition-all duration-300 hover:shadow-xl hover:shadow-orange/30 group">
              {h.cta_quote}
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollTo('#projects')} className="cursor-pointer flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/25 text-white font-body text-sm font-medium rounded hover:border-orange hover:text-orange transition-all duration-300">
              {h.cta_projects}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
