'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function FAQSection() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-28 lg:py-36 bg-cream-dark">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-ember text-xs tracking-[0.35em] uppercase block mb-4">{t.faq.label}</span>
          <h2 className="section-heading text-espresso">{t.faq.heading}</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
          className="space-y-0 border-t border-amber/20"
        >
          {t.faq.items.map((faq, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              className="border-b border-amber/20"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-6 py-6 text-left cursor-pointer group"
                aria-expanded={open === i}
              >
                <span className="font-heading text-xl text-espresso group-hover:text-ember transition-colors duration-200">{faq.q}</span>
                <span className="shrink-0 w-7 h-7 border border-amber/40 rounded-full flex items-center justify-center text-amber transition-all duration-200 group-hover:bg-amber group-hover:text-cream">
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="font-body text-sm text-charcoal/75 leading-relaxed pb-7">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
