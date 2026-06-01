'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function StatsSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-slate-mid border-b border-slate">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate"
        >
          {t.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="px-8 py-10 group"
            >
              <div className="font-heading text-4xl lg:text-5xl font-bold text-navy mb-2 group-hover:text-navy-mid transition-colors duration-300">{stat.value}</div>
              <div className="font-heading text-sm font-semibold text-charcoal mb-1.5">{stat.label}</div>
              <div className="font-body text-xs text-mist leading-relaxed">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
