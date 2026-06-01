'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from '@/lib/language'

export default function StorySection() {
  const { t } = useLanguage()
  const s = t.story

  return (
    <section id="story" className="py-28 lg:py-36 scroll-mt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="font-body text-ember text-xs tracking-[0.35em] uppercase block mb-5">
              {s.label}
            </span>
            <h2 className="section-heading text-espresso mb-8" style={{ whiteSpace: 'pre-line' }}>
              {s.heading}
            </h2>
            <div className="w-12 h-0.5 bg-amber mb-8" />
            <p className="font-body text-charcoal/80 text-base leading-[1.9] mb-6">{s.p1}</p>
            <p className="font-body text-charcoal/80 text-base leading-[1.9] mb-10">{s.p2}</p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { value: s.stat_founded, label: s.stat_founded_label },
                { value: s.stat_awards, label: s.stat_awards_label },
                { value: s.stat_sourcing, label: s.stat_sourcing_label },
                { value: s.stat_farms, label: s.stat_farms_label },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 border-amber pl-4">
                  <div className="font-heading text-2xl font-semibold text-espresso">{stat.value}</div>
                  <div className="font-body text-xs tracking-[0.15em] uppercase text-warm-gray mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative h-[560px] lg:h-[680px] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=85"
                alt="Executive Chef Marcus Cole at work in the Ember & Oak kitchen"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-amber/40 rounded-sm" />
            <div className="absolute -top-6 -right-6 bg-cream-dark p-6 shadow-xl max-w-[190px]">
              <div className="font-heading text-lg italic text-espresso leading-tight">{s.quote}</div>
              <div className="font-body text-xs text-warm-gray mt-3 tracking-wider uppercase">{s.quote_author}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
