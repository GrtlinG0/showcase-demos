'use client'

import { motion } from 'framer-motion'
import { FileText, BarChart3, Search, Briefcase, BookOpen, Users } from 'lucide-react'
import { useLanguage } from '@/lib/language'

const icons = [FileText, BarChart3, Search, Briefcase, BookOpen, Users]

export default function ServicesSection() {
  const { t } = useLanguage()
  const s = t.services

  return (
    <section id="services" className="py-24 lg:py-32 scroll-mt-20 bg-slate">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-0.5 bg-gold" />
            <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{s.label}</span>
          </div>
          <h2 className="section-heading text-navy mb-5">{s.heading}</h2>
          <p className="font-body text-steel text-lg leading-relaxed">{s.description}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {s.items.map((service, i) => {
            const Icon = icons[i]
            return (
              <motion.div key={service.title} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="bg-white border border-slate-mid rounded-sm p-7 group hover:border-navy/30 hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 bg-navy/5 rounded flex items-center justify-center mb-6 group-hover:bg-navy transition-all duration-300">
                  <Icon size={20} className="text-navy group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-navy mb-3">{service.title}</h3>
                <p className="font-body text-sm text-steel leading-relaxed mb-5">{service.description}</p>
                <ul className="space-y-2">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-gold shrink-0" />
                      <span className="font-body text-xs text-mist">{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
