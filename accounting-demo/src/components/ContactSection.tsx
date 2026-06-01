'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function ContactSection() {
  const { t } = useLanguage()
  const c = t.contact
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '', employees: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const infoItems = [
    { Icon: MapPin, label: c.address_label, lines: c.address_lines },
    { Icon: Phone, label: c.phone_label, lines: [c.phone] },
    { Icon: Mail, label: c.email_label, lines: [c.email] },
    { Icon: Clock, label: c.hours_label, lines: c.hours_lines },
  ]

  return (
    <section id="contact" className="py-24 lg:py-32 scroll-mt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-0.5 bg-gold" />
              <span className="font-body text-gold text-xs tracking-[0.35em] uppercase font-semibold">{c.label}</span>
            </div>
            <h2 className="section-heading text-navy mb-6">{c.heading}</h2>
            <p className="font-body text-steel text-base leading-relaxed mb-10">{c.description}</p>
            <div className="space-y-7">
              {infoItems.map(({ Icon, label, lines }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 bg-navy/6 border border-navy/10 rounded flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-navy" />
                  </div>
                  <div>
                    <div className="font-body text-xs text-mist tracking-wider uppercase font-semibold mb-1">{label}</div>
                    {lines.map((line) => <div key={line} className="font-body text-sm text-charcoal">{line}</div>)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center border border-gold/30 rounded-sm p-16">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                  <div className="text-gold text-2xl">✓</div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-3">{c.success_heading}</h3>
                <p className="font-body text-steel text-sm leading-relaxed max-w-xs">{c.success_text}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-slate border border-slate-mid rounded-sm p-8 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  {[{ key: 'name', label: c.form.name, type: 'text', req: true }, { key: 'email', label: c.form.email, type: 'email', req: true }].map(({ key, label, type, req }) => (
                    <div key={key}>
                      <label className="font-body text-xs text-mist tracking-wider uppercase font-semibold block mb-2">{label}</label>
                      <input type={type} required={req} value={(formData as Record<string, string>)[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} className="w-full border border-slate-mid bg-white text-charcoal px-4 py-3 rounded text-sm font-body focus:outline-none focus:border-navy/40 focus:ring-1 focus:ring-navy/20 transition-all duration-200" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-5">
                  {[{ key: 'phone', label: c.form.phone }, { key: 'company', label: c.form.company }].map(({ key, label }) => (
                    <div key={key}>
                      <label className="font-body text-xs text-mist tracking-wider uppercase font-semibold block mb-2">{label}</label>
                      <input type="text" value={(formData as Record<string, string>)[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} className="w-full border border-slate-mid bg-white text-charcoal px-4 py-3 rounded text-sm font-body focus:outline-none focus:border-navy/40 focus:ring-1 focus:ring-navy/20 transition-all duration-200" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="font-body text-xs text-mist tracking-wider uppercase font-semibold block mb-2">{c.form.service_label}</label>
                  <select required value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full border border-slate-mid bg-white text-charcoal px-4 py-3 rounded text-sm font-body focus:outline-none focus:border-navy/40 focus:ring-1 focus:ring-navy/20 transition-all duration-200">
                    <option value="">{c.form.service_placeholder}</option>
                    {c.services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-body text-xs text-mist tracking-wider uppercase font-semibold block mb-2">{c.form.message_label}</label>
                  <textarea rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={c.form.message_placeholder} className="w-full border border-slate-mid bg-white text-charcoal placeholder-mist/60 px-4 py-3 rounded text-sm font-body focus:outline-none focus:border-navy/40 focus:ring-1 focus:ring-navy/20 transition-all duration-200 resize-none" />
                </div>
                <button type="submit" className="w-full py-4 bg-navy text-white font-heading text-sm font-semibold rounded cursor-pointer hover:bg-navy-mid transition-colors duration-300 flex items-center justify-center gap-2 group">
                  {c.form.submit}
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <p className="font-body text-xs text-mist text-center leading-relaxed">{c.form.confidentiality}</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
