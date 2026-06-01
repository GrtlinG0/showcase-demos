'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function FAQSection() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 lg:py-32 scroll-mt-20 bg-concrete">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-0.5 bg-orange" />
            <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{t.faq.label}</span>
          </div>
          <h2 className="section-heading text-steel">{t.faq.heading}</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={{ visible: { transition: { staggerChildren: 0.07 } } }} className="space-y-3">
          {t.faq.items.map((faq, i) => (
            <motion.div key={i} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="bg-white border-l-4 border-white hover:border-orange overflow-hidden transition-all duration-300">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left cursor-pointer group" aria-expanded={open === i}>
                <span className="font-heading text-base font-semibold text-steel group-hover:text-orange transition-colors duration-200">{faq.q}</span>
                <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${open === i ? 'bg-orange text-steel' : 'bg-concrete text-fog'}`}>
                  {open === i ? <Minus size={13} /> : <Plus size={13} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
                    <p className="font-body text-sm text-iron leading-relaxed px-6 pb-6">{faq.a}</p>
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
