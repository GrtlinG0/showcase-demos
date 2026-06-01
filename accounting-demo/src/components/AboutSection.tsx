'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function AboutSection() {
  const { t } = useLanguage()
  const a = t.about

  return (
    <section id="about" className="py-24 lg:py-32 scroll-mt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }} className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="bg-navy rounded-sm p-10 text-white">
                <div className="font-body text-gold text-xs tracking-[0.3em] uppercase font-semibold mb-8">{a.letter_label}</div>
                <blockquote className="font-heading text-xl font-light leading-relaxed text-white/90 mb-8 italic">{a.quote}</blockquote>
                <div className="flex items-center gap-4 pt-6 border-t border-white/15">
                  <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                    <span className="font-heading text-lg font-bold text-gold">TH</span>
                  </div>
                  <div>
                    <div className="font-heading text-base font-semibold">{a.quote_author}</div>
                    <div className="font-body text-xs text-white/55 mt-0.5">{a.quote_title}</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/20 rounded-sm -z-10" />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-slate p-5 rounded-sm text-center">
                <div className="font-heading text-3xl font-bold text-navy">AICPA</div>
                <div className="font-body text-xs text-mist mt-1">Member Firm</div>
              </div>
              <div className="bg-slate p-5 rounded-sm text-center">
                <div className="font-heading text-3xl font-bold text-navy">PCAOB</div>
                <div className="font-body text-xs text-mist mt-1">Registered Auditor</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }} className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-0.5 bg-gold" />
              <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{a.label}</span>
            </div>
            <h2 className="section-heading text-navy mb-6">{a.heading}</h2>
            <p className="font-body text-steel text-base leading-relaxed mb-6">{a.p1}</p>
            <p className="font-body text-steel text-base leading-relaxed mb-10">{a.p2}</p>
            <div className="space-y-3">
              {a.differentiators.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                  <span className="font-body text-sm text-charcoal leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
