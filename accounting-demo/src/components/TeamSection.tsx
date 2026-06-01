'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language'

const initials = ['TH', 'CW', 'MC', 'SO']

export default function TeamSection() {
  const { t } = useLanguage()
  const tm = t.team

  return (
    <section id="team" className="py-24 lg:py-32 scroll-mt-20 bg-slate">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-0.5 bg-gold" />
            <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{tm.label}</span>
          </div>
          <h2 className="section-heading text-navy mb-4">{tm.heading}</h2>
          <p className="font-body text-steel text-lg leading-relaxed">{tm.description}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {tm.members.map((member, i) => (
            <motion.div key={member.name} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="bg-white rounded-sm border border-slate-mid p-6 group hover:border-navy/30 hover:shadow-md transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center mb-5 group-hover:bg-navy-mid transition-colors duration-300">
                <span className="font-heading text-2xl font-bold text-gold">{initials[i]}</span>
              </div>
              <div className="mb-4">
                <h3 className="font-heading text-lg font-bold text-navy">{member.name}</h3>
                <div className="font-body text-xs text-gold font-semibold tracking-wide mt-0.5">{member.credentials}</div>
                <div className="font-body text-xs text-mist mt-1">{member.title}</div>
              </div>
              <p className="font-body text-xs text-steel leading-relaxed mb-5">{member.bio}</p>
              <div className="space-y-1.5 pt-4 border-t border-slate-mid">
                {member.focus.map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-gold shrink-0" />
                    <span className="font-body text-xs text-mist">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
