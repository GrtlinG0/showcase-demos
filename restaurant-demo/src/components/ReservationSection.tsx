'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function ReservationSection() {
  const { t } = useLanguage()
  const r = t.reservation
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const inputClass = 'w-full bg-white/5 border border-cream/20 text-cream placeholder-cream/40 px-4 py-3 rounded text-sm font-body focus:outline-none focus:border-amber/60 focus:bg-white/8 transition-all duration-200'

  return (
    <section id="reservation" className="py-28 lg:py-36 scroll-mt-20 bg-espresso relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=40)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 bg-espresso/80" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>
            <span className="font-body text-amber text-xs tracking-[0.35em] uppercase block mb-5">{r.label}</span>
            <h2 className="section-heading text-cream mb-8" style={{ whiteSpace: 'pre-line' }}>{r.heading}</h2>
            <div className="w-12 h-0.5 bg-amber mb-8" />
            <p className="font-body text-cream/65 text-base leading-relaxed mb-12">{r.description}</p>
            <div className="space-y-6">
              {[
                { Icon: Calendar, label: r.hours_label, value: r.hours_value },
                { Icon: Clock, label: r.advance_label, value: r.advance_value },
                { Icon: Users, label: r.private_label, value: r.private_value },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 border border-amber/30 rounded flex items-center justify-center">
                    <Icon size={16} className="text-amber" />
                  </div>
                  <div>
                    <div className="font-body text-xs tracking-[0.15em] uppercase text-amber/80 mb-1">{label}</div>
                    <div className="font-body text-sm text-cream/70 leading-relaxed">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>
            {submitted ? (
              <div className="border border-amber/40 rounded p-12 text-center">
                <div className="text-amber text-4xl mb-4">✦</div>
                <h3 className="font-heading text-2xl text-cream mb-3">{r.success_heading}</h3>
                <p className="font-body text-cream/60 text-sm leading-relaxed">{r.success_text}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder={r.form.name} required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
                  <input type="email" placeholder={r.form.email} required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                </div>
                <input type="tel" placeholder={r.form.phone} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} />
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className={inputClass} />
                  <select value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} required className={inputClass}>
                    <option value="">{r.form.time}</option>
                    {['5:00pm','5:30pm','6:00pm','6:30pm','7:00pm','7:30pm','8:00pm','8:30pm','9:00pm'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select value={formData.guests} onChange={(e) => setFormData({ ...formData, guests: e.target.value })} className={inputClass}>
                    {[1,2,3,4,5,6,7].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? r.form.guest_singular : r.form.guests_plural}</option>
                    ))}
                    <option value="8+">{r.form.guests_many}</option>
                  </select>
                  <select value={formData.occasion} onChange={(e) => setFormData({ ...formData, occasion: e.target.value })} className={inputClass}>
                    <option value="">{r.form.occasion_placeholder}</option>
                    {r.form.occasions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <button type="submit" className="w-full py-4 bg-ember text-cream font-body text-sm tracking-[0.18em] uppercase rounded cursor-pointer hover:bg-ember-dark transition-colors duration-300 flex items-center justify-center gap-3 group">
                  {r.form.submit}
                  <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <p className="font-body text-xs text-cream/35 text-center leading-relaxed">{r.form.cancel_note}</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
