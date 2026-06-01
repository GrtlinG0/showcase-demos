'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function TestimonialsSection() {
  const { t } = useLanguage()
  const tm = t.testimonials

  return (
    <section className="py-24 lg:py-32 bg-steel relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=20)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-0.5 bg-orange" />
            <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{tm.label}</span>
            <div className="w-10 h-0.5 bg-orange" />
          </div>
          <h2 className="section-heading text-white mb-4">{tm.heading}</h2>
          <p className="font-body text-white/55 text-lg">{tm.sub}</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={{ visible: { transition: { staggerChildren: 0.15 } } }} className="grid md:grid-cols-3 gap-5">
          {tm.items.map((item) => (
            <motion.div key={item.author} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="bg-white/5 border border-white/10 rounded p-7 hover:bg-white/8 hover:border-orange/30 transition-all duration-300">
              <Quote size={28} className="text-orange mb-5 opacity-60" />
              <p className="font-body text-sm text-white/75 leading-relaxed mb-7 italic">&ldquo;{item.quote}&rdquo;</p>
              <div className="flex items-center gap-4 pt-5 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-orange flex items-center justify-center shrink-0">
                  <span className="font-heading text-sm font-bold text-steel">{item.initials}</span>
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-white">{item.author}</div>
                  <div className="font-body text-xs text-white/50">{item.title}</div>
                  <div className="font-body text-xs text-orange mt-0.5 font-medium">{item.detail}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
