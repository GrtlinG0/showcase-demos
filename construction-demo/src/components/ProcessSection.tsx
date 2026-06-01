'use client'

import { motion } from 'framer-motion'
import { Phone, Map, PenTool, Hammer, Star } from 'lucide-react'
import { useLanguage } from '@/lib/language'

const icons = [Phone, Map, PenTool, Hammer, Star]

export default function ProcessSection() {
  const { t } = useLanguage()
  const p = t.process

  return (
    <section id="process" className="py-24 lg:py-32 scroll-mt-20 bg-concrete">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="max-w-2xl mb-20">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-0.5 bg-orange" />
            <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{p.label}</span>
          </div>
          <h2 className="section-heading text-steel mb-5">{p.heading}</h2>
          <p className="font-body text-iron text-lg leading-relaxed">{p.description}</p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-6 top-10 bottom-10 w-px bg-gradient-to-b from-orange via-orange/50 to-orange/0" />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={{ visible: { transition: { staggerChildren: 0.15 } } }} className="space-y-10 lg:pl-24">
            {p.steps.map((step, i) => {
              const Icon = icons[i]
              return (
                <motion.div key={step.number} variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }} className="relative grid lg:grid-cols-5 gap-6 lg:gap-10 bg-white p-7 rounded group hover:shadow-md transition-shadow duration-300">
                  <div className="hidden lg:flex absolute -left-[88px] top-6 w-12 h-12 bg-orange rounded-full items-center justify-center shadow-lg shadow-orange/30">
                    <Icon size={20} className="text-steel" />
                  </div>
                  <div className="lg:col-span-1">
                    <div className="font-heading text-5xl font-bold text-steel/8 leading-none select-none">{step.number}</div>
                    <div className="flex items-center gap-2 mt-1 lg:hidden">
                      <div className="w-7 h-7 bg-orange rounded-full flex items-center justify-center">
                        <Icon size={14} className="text-steel" />
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-heading text-xl font-bold text-steel mb-3">{step.title}</h3>
                    <p className="font-body text-sm text-iron leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
