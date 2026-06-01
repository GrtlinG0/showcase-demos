'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function TestimonialsSection() {
  const { t } = useLanguage()

  return (
    <section className="py-28 lg:py-36 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-ember text-xs tracking-[0.35em] uppercase block mb-4">{t.testimonials.label}</span>
          <h2 className="section-heading text-espresso">{t.testimonials.heading}</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-3 gap-8"
        >
          {t.testimonials.items.map((item) => (
            <motion.div
              key={item.author}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              className="bg-cream-dark p-8 rounded-sm relative group hover:shadow-lg transition-shadow duration-300"
            >
              <div className="font-heading text-6xl text-amber/30 leading-none absolute top-4 left-6 select-none">&ldquo;</div>
              <div className="pt-8">
                <p className="font-heading text-lg italic text-charcoal leading-relaxed mb-8">{item.quote}</p>
                <div className="flex items-center gap-4 pt-6 border-t border-amber/20">
                  <div className="w-10 h-10 rounded-full bg-ember flex items-center justify-center shrink-0">
                    <span className="font-body text-xs text-cream font-semibold">{item.initials}</span>
                  </div>
                  <div>
                    <div className="font-body text-sm font-semibold text-espresso">{item.author}</div>
                    <div className="font-body text-xs text-warm-gray mt-0.5">{item.detail}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-amber fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="font-body text-xs text-warm-gray tracking-wide">{t.testimonials.rating_text}</p>
        </motion.div>
      </div>
    </section>
  )
}
