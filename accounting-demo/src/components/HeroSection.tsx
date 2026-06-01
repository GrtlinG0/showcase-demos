'use client'

import { motion } from 'framer-motion'
import { Shield, Award, TrendingUp, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function HeroSection() {
  const { t } = useLanguage()
  const h = t.hero
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-navy overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-mid opacity-95" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-navy-light/10 -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold/5 translate-y-1/3 -translate-x-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex items-center gap-3 mb-8">
              <div className="w-8 h-0.5 bg-gold" />
              <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{h.badge}</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }} className="section-heading text-white mb-6">
              {h.line1}<br />
              <span className="text-gold">{h.line2_accent}</span>{h.line2}<br />
              {h.line3}
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="font-body text-white/65 text-lg leading-relaxed mb-10 max-w-lg">
              {h.description}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }} className="flex flex-col sm:flex-row gap-4 mb-12">
              <button onClick={() => scrollTo('#contact')} className="cursor-pointer flex items-center justify-center gap-2 px-8 py-4 bg-gold text-navy font-heading text-sm font-bold tracking-wide rounded transition-all duration-300 hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 group">
                {h.cta_primary}
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button onClick={() => scrollTo('#services')} className="cursor-pointer flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-body text-sm font-semibold rounded transition-all duration-300 hover:border-gold/50 hover:text-gold">
                {h.cta_secondary}
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }} className="flex flex-wrap gap-4">
              {[{ Icon: Shield, text: h.badge_aicpa }, { Icon: Award, text: h.badge_pcaob }, { Icon: TrendingUp, text: h.badge_irs }].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded px-4 py-2">
                  <Icon size={13} className="text-gold" />
                  <span className="font-body text-xs text-white/70 font-semibold">{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.5 }} className="hidden lg:block">
            <div className="relative">
              <div className="bg-white/5 border border-white/10 rounded-lg p-8 backdrop-blur-sm">
                <div className="font-heading text-white text-lg font-semibold mb-6 flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  {h.snapshot_title}
                </div>
                {h.snapshot_items.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between py-4 border-b border-white/8 last:border-0">
                    <div className="font-body text-sm text-white/60">{stat.label}</div>
                    <div className="text-right">
                      <div className="font-heading text-lg text-white font-semibold">{stat.value}</div>
                      <div className="font-body text-xs text-gold">{stat.change}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-gold/10 border border-gold/20 rounded-lg px-6 py-4 flex items-center gap-3">
                <Shield size={18} className="text-gold shrink-0" />
                <p className="font-body text-xs text-white/70 leading-relaxed">{h.confidence}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
