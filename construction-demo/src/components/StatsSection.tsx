'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function StatsSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-steel">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="grid grid-cols-2 lg:grid-cols-4">
          {t.stats.map((stat, i) => (
            <motion.div key={stat.label} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className={`px-8 py-10 group border-r border-white/8 last:border-0 ${i === 1 ? 'lg:border-r border-white/8' : ''}`}>
              <div className="font-heading text-5xl font-bold text-orange mb-2">{stat.value}</div>
              <div className="font-heading text-sm font-semibold text-white/90">{stat.label}</div>
              <div className="font-body text-xs text-white/40 mt-1">{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
