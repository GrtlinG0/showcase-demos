'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function TeamSection() {
  const { t } = useLanguage()
  const tm = t.team

  return (
    <section id="team" className="py-24 lg:py-32 scroll-mt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-orange" />
              <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{tm.label}</span>
            </div>
            <h2 className="section-heading text-steel" style={{ whiteSpace: 'pre-line' }}>{tm.heading}</h2>
          </div>
          <p className="font-body text-fog text-sm max-w-xs leading-relaxed">{tm.sub}</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={{ visible: { transition: { staggerChildren: 0.12 } } }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {tm.members.map((member, i) => (
            <motion.div key={member.name} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="border border-concrete-mid rounded group hover:border-orange/30 hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className={`${tm.colors[i]} h-2`} />
              <div className="p-6">
                <div className={`w-14 h-14 rounded ${tm.colors[i]} flex items-center justify-center mb-4`}>
                  <span className="font-heading text-xl font-bold text-white">{tm.initials[i]}</span>
                </div>
                <h3 className="font-heading text-lg font-bold text-steel">{member.name}</h3>
                <div className="font-body text-xs text-orange font-semibold tracking-wide uppercase mt-0.5 mb-4">{member.title}</div>
                <p className="font-body text-xs text-iron leading-relaxed mb-5">{member.bio}</p>
                <div className="space-y-1.5 pt-4 border-t border-concrete-mid">
                  {member.certs.map((cert) => (
                    <div key={cert} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-orange shrink-0" />
                      <span className="font-body text-xs text-fog">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
