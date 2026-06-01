'use client'

import { motion } from 'framer-motion'
import { Phone, Search, FileCheck, RefreshCw } from 'lucide-react'
import { useLanguage } from '@/lib/language'

const icons = [Phone, Search, FileCheck, RefreshCw]

export default function ProcessSection() {
  const { t } = useLanguage()
  const p = t.process

  return (
    <section id="process" className="py-24 lg:py-32 scroll-mt-20 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-0.5 bg-gold" />
            <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{p.label}</span>
            <div className="w-8 h-0.5 bg-gold" />
          </div>
          <h2 className="section-heading text-white mb-5">{p.heading}</h2>
          <p className="font-body text-white/60 text-lg leading-relaxed">{p.description}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-0"
        >
          {p.steps.map((step, i) => {
            const Icon = icons[i]
            return (
              <motion.div key={step.number} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="relative p-8 group">
                {i < p.steps.length - 1 && <div className="absolute top-8 right-0 w-px h-16 bg-white/10 hidden lg:block" />}
                <div className="font-heading text-6xl font-bold text-white/5 absolute top-4 right-6 select-none leading-none">{step.number}</div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded border border-gold/40 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                    <Icon size={20} className="text-gold group-hover:text-navy transition-colors duration-300" />
                  </div>
                  <div className="font-body text-gold text-xs font-semibold tracking-widest mb-3 uppercase">Step {step.number}</div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-4">{step.title}</h3>
                  <p className="font-body text-sm text-white/55 leading-relaxed mb-5">{step.description}</p>
                  <div className="font-body text-xs text-gold/70 font-semibold">{step.detail}</div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
