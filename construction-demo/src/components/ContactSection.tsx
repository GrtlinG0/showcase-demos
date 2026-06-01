'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/lib/language'

export default function ContactSection() {
  const { t } = useLanguage()
  const c = t.contact
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', projectType: '', budget: '', timeline: '', location: '', description: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const inputClass = 'w-full border border-concrete-mid bg-white text-steel placeholder-fog/60 px-4 py-3 rounded text-sm font-body focus:outline-none focus:border-orange/50 focus:ring-1 focus:ring-orange/20 transition-all duration-200'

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
              <div className="w-10 h-0.5 bg-orange" />
              <span className="font-body text-orange text-xs tracking-[0.35em] uppercase font-semibold">{c.label}</span>
            </div>
            <h2 className="section-heading text-steel mb-6">{c.heading}</h2>
            <p className="font-body text-iron text-base leading-relaxed mb-10">{c.description}</p>
            <div className="space-y-6">
              {infoItems.map(({ Icon, label, lines }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 bg-orange/10 border border-orange/20 rounded flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-orange" />
                  </div>
                  <div>
                    <div className="font-body text-xs text-fog font-semibold tracking-wider uppercase mb-1">{label}</div>
                    {lines.map((line) => <div key={line} className="font-body text-sm text-iron">{line}</div>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-concrete rounded">
              <div className="font-heading text-sm font-bold text-steel mb-3">{c.credentials_label}</div>
              <div className="space-y-2">
                {c.credentials.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                    <span className="font-body text-xs text-iron">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center border-2 border-orange/20 rounded p-16">
                <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mb-6">
                  <div className="text-orange text-2xl font-bold">✓</div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-steel mb-3">{c.success_heading}</h3>
                <p className="font-body text-iron text-sm leading-relaxed max-w-xs">{c.success_text}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  {[{ key: 'name', label: c.form.name, type: 'text', req: true }, { key: 'email', label: c.form.email, type: 'email', req: true }].map(({ key, label, type, req }) => (
                    <div key={key}>
                      <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{label}</label>
                      <input type={type} required={req} value={(formData as Record<string, string>)[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} className={inputClass} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-5">
                  {[{ key: 'phone', label: c.form.phone, placeholder: c.form.location_placeholder }, { key: 'company', label: c.form.company, placeholder: '' }].map(({ key, label }) => (
                    <div key={key}>
                      <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{label}</label>
                      <input type="text" value={(formData as Record<string, string>)[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} className={inputClass} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{c.form.type_label}</label>
                    <select required value={formData.projectType} onChange={(e) => setFormData({ ...formData, projectType: e.target.value })} className={inputClass}>
                      <option value="">{c.form.type_placeholder}</option>
                      {c.project_types.map((tp) => <option key={tp}>{tp}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{c.form.budget_label}</label>
                    <select value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} className={inputClass}>
                      <option value="">{c.form.budget_placeholder}</option>
                      {c.budget_ranges.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{c.form.timeline_label}</label>
                    <input type="text" placeholder={c.form.timeline_placeholder} value={formData.timeline} onChange={(e) => setFormData({ ...formData, timeline: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{c.form.location_label}</label>
                    <input type="text" placeholder={c.form.location_placeholder} value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="font-body text-xs text-fog font-semibold tracking-wider uppercase block mb-2">{c.form.desc_label}</label>
                  <textarea rows={4} required placeholder={c.form.desc_placeholder} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className={`${inputClass} resize-none`} />
                </div>
                <button type="submit" className="w-full py-4 bg-orange text-steel font-heading text-sm font-bold tracking-wide rounded cursor-pointer hover:bg-orange-dark transition-all duration-300 hover:shadow-lg hover:shadow-orange/30 flex items-center justify-center gap-2 group">
                  {c.form.submit}
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <p className="font-body text-xs text-fog text-center">{c.form.note}</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
