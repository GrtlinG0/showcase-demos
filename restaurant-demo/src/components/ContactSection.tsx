'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function ContactSection() {
  const { t } = useLanguage()
  const c = t.contact
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const infoItems = [
    { Icon: MapPin, label: c.address_label, lines: c.address_lines },
    { Icon: Phone, label: c.phone_label, lines: [c.phone] },
    { Icon: Mail, label: c.email_label, lines: [c.email] },
    { Icon: Clock, label: c.hours_label, lines: c.hours_lines },
  ]

  return (
    <section id="contact" className="py-28 lg:py-36 scroll-mt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-body text-ember text-xs tracking-[0.35em] uppercase block mb-4">{c.label}</span>
          <h2 className="section-heading text-espresso">{c.heading}</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {infoItems.map(({ Icon, label, lines }) => (
                <div key={label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 border border-amber/40 rounded flex items-center justify-center">
                    <Icon size={16} className="text-amber" />
                  </div>
                  <div>
                    <div className="font-body text-xs tracking-[0.15em] uppercase text-warm-gray mb-2">{label}</div>
                    {lines.map((line) => (
                      <div key={line} className="font-body text-sm text-charcoal leading-relaxed">{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="h-56 bg-cream-dark rounded-sm flex items-center justify-center border border-amber/20">
              <div className="text-center">
                <MapPin size={28} className="text-amber mx-auto mb-3" />
                <p className="font-body text-sm text-warm-gray">147 W Randolph St, Chicago</p>
                <a
                  href="https://maps.google.com/?q=147+W+Randolph+St+Chicago+IL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-ember underline underline-offset-2 mt-2 block hover:text-ember-dark transition-colors"
                >
                  {c.map_link}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
            <h3 className="font-heading text-2xl text-espresso mb-8">{c.form_heading}</h3>
            {sent ? (
              <div className="bg-cream-dark border border-amber/30 rounded p-8 text-center">
                <div className="text-amber text-3xl mb-3">✦</div>
                <p className="font-heading text-xl text-espresso mb-2">{c.success_heading}</p>
                <p className="font-body text-sm text-warm-gray">{c.success_text}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="text" placeholder={c.form.name} required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full border border-amber/30 bg-transparent text-espresso placeholder-warm-gray px-4 py-3.5 rounded text-sm font-body focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber/30 transition-all duration-200" />
                <input type="email" placeholder={c.form.email} required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full border border-amber/30 bg-transparent text-espresso placeholder-warm-gray px-4 py-3.5 rounded text-sm font-body focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber/30 transition-all duration-200" />
                <textarea rows={5} placeholder={c.form.message} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full border border-amber/30 bg-transparent text-espresso placeholder-warm-gray px-4 py-3.5 rounded text-sm font-body focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber/30 transition-all duration-200 resize-none" />
                <button type="submit" className="w-full py-4 bg-espresso text-cream font-body text-sm tracking-[0.18em] uppercase rounded cursor-pointer hover:bg-charcoal transition-colors duration-300">
                  {c.form.submit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
