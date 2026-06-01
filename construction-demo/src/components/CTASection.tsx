'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function CTASection() {
  const { t } = useLanguage()
  const c = t.cta
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="py-20 bg-orange relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-dark/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-steel leading-tight mb-4">{c.heading}</h2>
            <p className="font-body text-steel/75 text-lg leading-relaxed">{c.sub}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              {c.points.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle size={15} className="text-steel shrink-0" />
                  <span className="font-body text-sm text-steel font-medium">{point}</span>
                </div>
              ))}
            </div>
            <button onClick={() => scrollTo('#contact')} className="cursor-pointer flex items-center justify-center gap-2 px-8 py-4 bg-steel text-white font-heading text-sm font-bold tracking-wide rounded hover:bg-steel-mid transition-all duration-300 hover:shadow-xl group">
              {c.button}
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
