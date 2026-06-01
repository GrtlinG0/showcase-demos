'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function FAQSection() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 lg:py-32 scroll-mt-20 bg-slate">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-0.5 bg-gold" />
            <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{t.faq.label}</span>
            <div className="w-8 h-0.5 bg-gold" />
          </div>
          <h2 className="section-heading text-navy">{t.faq.heading}</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={{ visible: { transition: { staggerChildren: 0.07 } } }} className="border border-slate-mid rounded-sm overflow-hidden bg-white divide-y divide-slate-mid">
          {t.faq.items.map((faq, i) => (
            <motion.div key={i} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4 } } }}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-6 px-7 py-5 text-left cursor-pointer group hover:bg-slate/50 transition-colors duration-200" aria-expanded={open === i}>
                <span className={`font-heading text-base font-semibold transition-colors duration-200 ${open === i ? 'text-navy' : 'text-charcoal group-hover:text-navy'}`}>{faq.q}</span>
                <span className={`shrink-0 w-7 h-7 rounded border flex items-center justify-center transition-all duration-200 ${open === i ? 'bg-navy border-navy text-white' : 'border-slate-mid text-mist group-hover:border-navy/40'}`}>
                  {open === i ? <Minus size={13} /> : <Plus size={13} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
                    <p className="font-body text-sm text-steel leading-relaxed px-7 pb-6">{faq.a}</p>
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
