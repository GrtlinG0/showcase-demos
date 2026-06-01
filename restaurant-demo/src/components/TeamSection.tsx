'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from '@/lib/language'

const photos = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80',
  'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&w=400&h=500&q=80',
]

export default function TeamSection() {
  const { t } = useLanguage()

  return (
    <section id="team" className="py-28 lg:py-36 scroll-mt-20 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-body text-ember text-xs tracking-[0.35em] uppercase block mb-4">{t.team.label}</span>
          <h2 className="section-heading text-espresso">{t.team.heading}</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-3 gap-10 lg:gap-14"
        >
          {t.team.members.map((member, i) => (
            <motion.div
              key={member.name}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
              className="group"
            >
              <div className="relative h-80 mb-7 overflow-hidden rounded-sm">
                <Image
                  src={photos[i]}
                  alt={`${member.name} — ${member.title}`}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
              </div>
              <div className="border-l-2 border-amber pl-5 mb-5">
                <h3 className="font-heading text-2xl text-espresso font-semibold mb-1">{member.name}</h3>
                <p className="font-body text-xs tracking-[0.15em] uppercase text-ember">{member.title}</p>
              </div>
              <p className="font-body text-sm text-charcoal/75 leading-relaxed mb-5">{member.bio}</p>
              <div className="flex flex-col gap-1.5">
                {member.credentials.map((cred) => (
                  <div key={cred} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber shrink-0" />
                    <span className="font-body text-xs text-warm-gray">{cred}</span>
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
