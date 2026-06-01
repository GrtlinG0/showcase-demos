'use client'

import { motion } from 'framer-motion'
import { Building2, Home, Wrench, Factory, BarChart2, Layers } from 'lucide-react'
import { useLanguage } from '@/lib/language'

const icons = [Building2, Home, Wrench, Factory, BarChart2, Layers]

export default function ServicesSection() {
  const { t } = useLanguage()
  const s = t.services

  return (
    <section id="services" className="py-24 lg:py-32 scroll-mt-20 bg-concrete">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{s.label}</span>
            </div>
            <h2 className="section-heading text-steel">{s.heading}</h2>
          </div>
          <div className="flex items-end">
            <p className="font-body text-iron text-lg leading-relaxed">{s.description}</p>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {s.items.map((service, i) => {
            const Icon = icons[i]
            return (
              <motion.div key={service.title} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="bg-white border-l-4 border-orange/0 hover:border-orange p-7 group transition-all duration-300 hover:shadow-lg cursor-default">
                <div className="w-12 h-12 bg-steel/5 rounded flex items-center justify-center mb-5 group-hover:bg-steel transition-all duration-300">
                  <Icon size={22} className="text-steel group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-xl font-bold text-steel mb-3">{service.title}</h3>
                <p className="font-body text-sm text-iron leading-relaxed mb-5">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => <span key={tag} className="font-body text-xs text-fog bg-concrete px-2.5 py-1 rounded">{tag}</span>)}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
