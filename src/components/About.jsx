import { motion } from 'framer-motion'
import { Briefcase, Cloud, Landmark, Layers } from 'lucide-react'
import { profile } from '../data/profile'

const iconMap = {
  briefcase: Briefcase,
  cloud: Cloud,
  landmark: Landmark,
  layers: Layers,
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
              Background
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              About Me
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-[#A1A1AA]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Four Information Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            {profile.aboutCards.map((card) => {
              const Icon = iconMap[card.icon] || Cloud
              return (
                <div
                  key={card.value}
                  className="surface-card-interactive rounded-xl p-5"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0078D4]/12 text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-2xl font-bold tracking-tight text-white">
                    {card.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-zinc-200">{card.label}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{card.detail}</p>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
