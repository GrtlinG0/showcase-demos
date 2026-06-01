'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Ruler, DollarSign, Calendar } from 'lucide-react'
import { useLanguage } from '@/lib/language'

const imageSrcs = [
  'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
]

export default function ProjectsSection() {
  const { t } = useLanguage()
  const p = t.projects

  return (
    <section id="projects" className="py-24 lg:py-32 scroll-mt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{p.label}</span>
            </div>
            <h2 className="section-heading text-steel">{p.heading}</h2>
          </div>
          <p className="font-body text-fog text-sm max-w-xs">{p.sub}</p>
        </motion.div>

        <div className="space-y-6">
          {p.items.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: i * 0.1 }} className="grid md:grid-cols-2 gap-0 overflow-hidden group">
              <div className={`relative h-72 md:h-80 overflow-hidden ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <Image src={imageSrcs[i]} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute top-4 left-4">
                  <span className="font-body text-xs font-semibold text-white bg-orange px-3 py-1.5 rounded">{project.tag}</span>
                </div>
              </div>
              <div className={`bg-concrete p-8 lg:p-10 flex flex-col justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="font-body text-xs text-orange font-semibold tracking-wider uppercase mb-3">{project.category}</div>
                <h3 className="font-heading text-2xl lg:text-3xl font-bold text-steel mb-4">{project.title}</h3>
                <p className="font-body text-sm text-iron leading-relaxed mb-8">{project.description}</p>
                <div className="flex flex-wrap gap-6 pt-6 border-t border-concrete-mid">
                  {[{ Icon: Ruler, label: project.size }, { Icon: DollarSign, label: project.value }, { Icon: Calendar, label: project.year }].map(({ Icon, label }) => (
                    <div key={label} className="flex items-center gap-2">
                      <Icon size={14} className="text-orange" />
                      <span className="font-body text-sm font-medium text-steel">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
