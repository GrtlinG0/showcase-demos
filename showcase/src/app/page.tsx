'use client'

import { motion } from 'framer-motion'
import {
  ExternalLink,
  Code2,
  Palette,
  Zap,
  Shield,
  ChevronRight,
  Star,
} from 'lucide-react'

const demos = [
  {
    id: 'restaurant',
    name: 'Ember & Oak',
    category: 'Fine Dining Restaurant',
    location: 'Chicago, IL',
    port: 3001,
    color: '#C84B31',
    colorName: 'Ember Red',
    secondaryColor: '#D4A857',
    bgGradient: 'from-[#1C0A02] via-[#3D2B1F] to-[#C84B31]',
    tagline: 'Where Every Meal Is a Story',
    challenge:
      'Create an emotionally compelling online presence for a fine dining establishment that drives reservations, communicates premium brand positioning, and showcases the culinary philosophy without relying on generic restaurant templates.',
    approach:
      'Led with cinematic typography using Cormorant Garamond, building a warm and intimate visual identity rooted in deep ember reds and cream tones. Developed a tabbed menu interface, gallery with hover reveals, and a full reservation form. Every section contributes to an emotional narrative about the restaurant\'s philosophy.',
    results: [
      'Full reservation flow with confirmation',
      'Seasonal menu with animated tab switching',
      'Chef team profiles with parallax imagery',
      'Mobile-first responsive across all breakpoints',
    ],
    techHighlight: 'Motion-driven animations with Framer Motion scroll reveals',
    sections: ['Hero', 'Story', 'Menu', 'Gallery', 'Reservations', 'Team', 'Testimonials', 'FAQ', 'Contact'],
    fonts: 'Cormorant Garamond + Lato',
    designStyle: 'Vibrant & Block-based + Motion-Driven',
  },
  {
    id: 'accounting',
    name: 'Harrington & Associates',
    category: 'CPA & Accounting Firm',
    location: 'New York, NY',
    port: 3002,
    color: '#C5A028',
    colorName: 'Prestige Gold',
    secondaryColor: '#0D2240',
    bgGradient: 'from-[#0D2240] via-[#1A4A7A] to-[#0D2240]',
    tagline: 'Precision. Integrity. Results.',
    challenge:
      'Build an authoritative digital presence for a 35-year-old CPA firm that establishes credibility, differentiates from competitors, and generates qualified leads from businesses seeking premium accounting services.',
    approach:
      'Applied Swiss Modernism design principles with a deep navy and gold color system that communicates authority and trust. The hero features a live "client snapshot" dashboard widget to immediately demonstrate value. Senior partner profiles replace generic team grids, and every section reinforces competence through specificity — real statistics, named credentials, and detailed process documentation.',
    results: [
      'Comprehensive lead capture form with service selector',
      'Four-step process section with visual timeline',
      'Partner profiles with specialization areas',
      'Trust badges and AICPA/PCAOB credential display',
    ],
    techHighlight: 'Hero dashboard widget showing live client metrics snapshot',
    sections: ['Hero', 'Stats', 'Services', 'About', 'Team', 'Process', 'Testimonials', 'FAQ', 'Contact'],
    fonts: 'Lexend + Source Sans 3',
    designStyle: 'Swiss Modernism + Trust & Authority',
  },
  {
    id: 'construction',
    name: 'Ironclad Construction Group',
    category: 'General Contractor',
    location: 'Dallas, TX',
    port: 3003,
    color: '#F5A623',
    colorName: 'Safety Orange',
    secondaryColor: '#1C2B3A',
    bgGradient: 'from-[#0F1923] via-[#1C2B3A] to-[#243447]',
    tagline: 'Built to Last. Built Right.',
    challenge:
      'Design a high-impact contractor website that showcases completed projects at scale, builds trust with commercial real estate developers, and converts visitors into qualified quote requests without appearing generic or amateur.',
    approach:
      'Adopted a bold, industrial aesthetic using Space Grotesk with a steel and safety-orange palette drawn directly from the UI UX Pro Max construction industry specifications. The project section pairs detailed case studies with photography to communicate scale and competence. A five-step process section eliminates buyer anxiety, and the quote request form captures all necessary project scope information upfront to qualify leads.',
    results: [
      'Four-project showcase with alternating layout',
      'Detailed quote request form with project scoping fields',
      'Safety and licensing credential display',
      'Process section with visual step-by-step timeline',
    ],
    techHighlight: 'Alternating project showcase with before/after photo + case study text layout',
    sections: ['Hero', 'Stats', 'Services', 'Projects', 'Process', 'Team', 'Testimonials', 'FAQ', 'Quote CTA', 'Contact'],
    fonts: 'Space Grotesk + Work Sans',
    designStyle: 'Bold Minimalism + Feature-Rich Showcase',
  },
]

const techStack = [
  { label: 'Framework', value: 'Next.js 15 (App Router)', Icon: Code2 },
  { label: 'Styling', value: 'Tailwind CSS v4', Icon: Palette },
  { label: 'Animations', value: 'Framer Motion v11', Icon: Zap },
  { label: 'Icons', value: 'Lucide React', Icon: Star },
  { label: 'Type Safety', value: 'TypeScript 5', Icon: Shield },
  { label: 'Fonts', value: 'Google Fonts via next/font', Icon: Code2 },
]

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-bg">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div>
            <span className="font-heading text-text text-sm font-bold tracking-tight">Portfolio Showcase</span>
            <span className="font-body text-muted text-xs ml-2">· Client Demo Collection</span>
          </div>
          <a
            href="../Portfolio"
            className="font-body text-xs text-muted hover:text-accent transition-colors duration-200 flex items-center gap-1.5"
          >
            Back to Portfolio
            <ExternalLink size={12} />
          </a>
        </div>
      </nav>

      <section className="pt-40 pb-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase font-medium">
              Portfolio Demo Collection
            </span>
          </div>
          <h1
            className="font-heading text-text mb-6 leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 800 }}
          >
            Three Industries.<br />
            Three Distinct Brands.<br />
            <span className="text-muted">One Standard of Quality.</span>
          </h1>
          <p className="font-body text-muted text-lg leading-relaxed max-w-2xl mb-10">
            Each site below is a fully functional, production-quality website built to showcase
            design and development capabilities for real businesses. These are not templates —
            each has a unique visual identity, content strategy, and conversion architecture
            tailored to its specific industry and audience.
          </p>
          <div className="flex flex-wrap gap-3">
            {['Restaurant · Emotional Design', 'Accounting · Trust & Authority', 'Construction · Project Showcase'].map(
              (tag) => (
                <span
                  key={tag}
                  className="font-body text-xs text-muted border border-border px-3 py-1.5 rounded"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </motion.div>
      </section>

      <section className="pb-24 px-6 max-w-7xl mx-auto space-y-16">
        {demos.map((demo, i) => (
          <motion.div
            key={demo.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
            className="border border-border rounded-xl overflow-hidden bg-surface"
          >
            <div className={`relative h-56 bg-gradient-to-br ${demo.bgGradient} overflow-hidden`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-8">
                  <div
                    className="font-heading text-5xl font-bold mb-3"
                    style={{ color: demo.color }}
                  >
                    {demo.name}
                  </div>
                  <div className="font-body text-white/60 text-sm tracking-widest uppercase">
                    {demo.tagline}
                  </div>
                </div>
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className="font-body text-xs font-bold px-3 py-1.5 rounded"
                  style={{ backgroundColor: demo.color, color: '#fff' }}
                >
                  {demo.category}
                </span>
                <span className="font-body text-xs text-white/50 border border-white/15 px-3 py-1.5 rounded">
                  {demo.location}
                </span>
              </div>
              <div className="absolute bottom-4 right-4">
                <a
                  href={`http://localhost:${demo.port}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-heading text-sm font-bold px-5 py-2.5 rounded transition-all duration-300 hover:shadow-lg"
                  style={{ backgroundColor: demo.color, color: '#fff' }}
                >
                  View Live Demo
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <h3 className="font-heading text-text text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 rounded" style={{ backgroundColor: demo.color }} />
                  The Business Challenge
                </h3>
                <p className="font-body text-muted text-sm leading-relaxed">{demo.challenge}</p>
              </div>

              <div className="lg:col-span-1">
                <h3 className="font-heading text-text text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 rounded" style={{ backgroundColor: demo.color }} />
                  Design Approach
                </h3>
                <p className="font-body text-muted text-sm leading-relaxed">{demo.approach}</p>
              </div>

              <div className="lg:col-span-1">
                <h3 className="font-heading text-text text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 rounded" style={{ backgroundColor: demo.color }} />
                  Key Deliverables
                </h3>
                <ul className="space-y-2 mb-6">
                  {demo.results.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <ChevronRight size={13} className="mt-0.5 shrink-0" style={{ color: demo.color }} />
                      <span className="font-body text-sm text-muted">{r}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-5 space-y-3">
                  <div>
                    <span className="font-body text-xs text-subtle uppercase tracking-wider">Typography</span>
                    <div className="font-body text-sm text-text mt-1">{demo.fonts}</div>
                  </div>
                  <div>
                    <span className="font-body text-xs text-subtle uppercase tracking-wider">Design Style</span>
                    <div className="font-body text-sm text-text mt-1">{demo.designStyle}</div>
                  </div>
                  <div>
                    <span className="font-body text-xs text-subtle uppercase tracking-wider">Sections ({demo.sections.length})</span>
                    <div className="font-body text-xs text-muted mt-1.5 flex flex-wrap gap-1.5">
                      {demo.sections.map((s) => (
                        <span key={s} className="bg-surface-mid border border-border px-2 py-0.5 rounded text-[11px]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-8 pb-6">
              <div
                className="rounded-lg px-5 py-3.5 font-body text-sm"
                style={{ backgroundColor: `${demo.color}12`, border: `1px solid ${demo.color}25` }}
              >
                <span className="font-semibold" style={{ color: demo.color }}>Technical highlight:</span>
                <span className="text-muted ml-2">{demo.techHighlight}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-heading text-text text-3xl font-bold mb-3">
            Shared Technology Foundation
          </h2>
          <p className="font-body text-muted text-base mb-10 max-w-xl">
            All three demos share a consistent, modern technology stack built with performance,
            accessibility, and developer experience in mind.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map(({ label, value, Icon }) => (
              <div
                key={label}
                className="bg-surface border border-border rounded-lg p-5 group hover:border-accent/30 transition-colors duration-300"
              >
                <Icon size={18} className="text-muted mb-3 group-hover:text-accent transition-colors duration-300" />
                <div className="font-body text-xs text-subtle uppercase tracking-wider mb-1.5">{label}</div>
                <div className="font-heading text-text text-sm font-semibold leading-tight">{value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-surface border border-border rounded-xl p-10"
        >
          <h2 className="font-heading text-text text-2xl font-bold mb-4">
            How to Run the Demos
          </h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="font-body text-muted text-sm leading-relaxed mb-6">
                Each demo runs independently. From the{' '}
                <code className="font-mono text-accent text-xs bg-accent/10 px-1.5 py-0.5 rounded">
                  test-webs/
                </code>{' '}
                root:
              </p>
              <div className="space-y-3">
                {[
                  { cmd: 'cd restaurant-demo && npm run dev', desc: 'Ember & Oak → localhost:3001' },
                  { cmd: 'cd accounting-demo && npm run dev', desc: 'Harrington & Associates → localhost:3002' },
                  { cmd: 'cd construction-demo && npm run dev', desc: 'Ironclad Construction → localhost:3003' },
                  { cmd: 'cd showcase && npm run dev', desc: 'This showcase hub → localhost:3000' },
                ].map(({ cmd, desc }) => (
                  <div key={cmd} className="rounded-lg overflow-hidden">
                    <div className="bg-bg border border-border px-4 py-3 font-mono text-xs text-accent">
                      {cmd}
                    </div>
                    <div className="bg-surface-mid border border-border border-t-0 px-4 py-2 font-body text-xs text-muted">
                      {desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-heading text-text text-base font-bold mb-4">
                Portfolio Integration
              </h3>
              <p className="font-body text-muted text-sm leading-relaxed mb-4">
                To link these demos from the main Portfolio site at{' '}
                <code className="font-mono text-accent text-xs bg-accent/10 px-1.5 py-0.5 rounded">
                  ../Portfolio
                </code>
                :
              </p>
              <ul className="space-y-3">
                {[
                  'Add a "Showcase Work" section to the Portfolio homepage',
                  'Link to localhost:3000 (this page) for the case study hub',
                  'Or link directly to individual demos (3001, 3002, 3003)',
                  'For production: deploy to Vercel with separate projects or subdomain routing',
                  'Each demo exports as a static site — no server required for hosting',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <ChevronRight size={13} className="text-accent mt-0.5 shrink-0" />
                    <span className="font-body text-sm text-muted">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-accent/5 border border-accent/15 rounded-lg">
                <p className="font-body text-xs text-muted leading-relaxed">
                  <span className="text-accent font-semibold">Production tip:</span> Deploy all four
                  projects to Vercel with environment variable{' '}
                  <code className="font-mono bg-bg text-accent px-1 py-0.5 rounded text-[11px]">
                    NODE_ENV=production
                  </code>
                  . Each demo is fully static and can be deployed to any static hosting provider.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-subtle">
            Portfolio Showcase · Built with Next.js + Tailwind CSS v4 + Framer Motion
          </p>
          <p className="font-body text-xs text-subtle">
            Design guidance from{' '}
            <a
              href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-text transition-colors duration-200"
            >
              UI UX Pro Max
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
