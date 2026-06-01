'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/language'

export default function MenuSection() {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const categories = t.menu.categories
  const active = categories[activeIndex]

  return (
    <section id="menu" className="py-28 lg:py-36 scroll-mt-20 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-ember text-xs tracking-[0.35em] uppercase block mb-4">
            {t.menu.label}
          </span>
          <h2 className="section-heading text-espresso mb-4">{t.menu.heading}</h2>
          <p className="font-body text-warm-gray text-sm tracking-wide max-w-md mx-auto">
            {t.menu.description}
          </p>
        </motion.div>

        <div className="flex justify-center gap-0 mb-16 border-b border-amber/20">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setActiveIndex(i)}
              className={`cursor-pointer px-8 py-4 font-heading text-lg transition-all duration-300 border-b-2 -mb-px ${
                activeIndex === i
                  ? 'text-espresso border-ember'
                  : 'text-warm-gray border-transparent hover:text-charcoal hover:border-amber/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="text-center mb-12">
              <p className="font-heading text-xl italic text-warm-gray">{active.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
              {active.items.map((item, i) => (
                <div
                  key={item.name}
                  className={`py-7 ${i % 2 === 0 ? 'md:pr-8' : 'md:pl-8'} ${
                    i < active.items.length - 2 ? 'border-b border-amber/15' : ''
                  } ${i < active.items.length - 1 ? 'md:border-b' : ''}`}
                >
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-heading text-xl font-semibold text-espresso">{item.name}</h3>
                      {item.tag && (
                        <span className="font-body text-[10px] tracking-[0.15em] uppercase text-amber border border-amber/50 px-2 py-0.5 rounded-full">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="font-heading text-xl text-ember shrink-0 mt-0.5">{item.price}</span>
                  </div>
                  <p className="font-body text-sm text-warm-gray leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-14">
              <p className="font-body text-xs text-warm-gray tracking-wide mb-6">{t.menu.note}</p>
              <button
                onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}
                className="cursor-pointer inline-block font-body text-sm tracking-[0.18em] uppercase text-ember border-b border-ember/50 pb-0.5 hover:text-ember-dark hover:border-ember-dark transition-colors duration-200"
              >
                {t.menu.cta}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
