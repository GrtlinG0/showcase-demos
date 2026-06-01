'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function TestimonialsSection() {
  const { t } = useLanguage()
  const tm = t.testimonials

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-0.5 bg-gold" />
            <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{tm.label}</span>
            <div className="w-8 h-0.5 bg-gold" />
          </div>
          <h2 className="section-heading text-navy mb-4">{tm.heading}</h2>
          <p className="font-body text-steel text-lg max-w-xl mx-auto">{tm.subheading}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-3 gap-6"
        >
          {tm.items.map((item) => (
            <motion.div key={item.author} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="bg-slate border border-slate-mid rounded-sm p-7 hover:border-navy/20 hover:shadow-md transition-all duration-300">
              <div className="flex items-start gap-2 mb-5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 fill-gold" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-body text-sm text-charcoal leading-relaxed mb-7 italic">&ldquo;{item.quote}&rdquo;</p>
              <div className="pt-5 border-t border-slate-mid flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0">
                  <span className="font-heading text-sm font-bold text-gold">{item.initials}</span>
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-navy">{item.author}</div>
                  <div className="font-body text-xs text-mist">{item.title}, {item.company}</div>
                  <div className="font-body text-xs text-gold mt-0.5 font-semibold">{item.years}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-14 p-8 bg-navy/4 border border-navy/10 rounded-sm grid sm:grid-cols-3 gap-6 text-center">
          {tm.social_proof.map((item) => (
            <div key={item.label}>
              <div className="font-heading text-2xl font-bold text-navy">{item.value}</div>
              <div className="font-body text-xs text-steel mt-1">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
