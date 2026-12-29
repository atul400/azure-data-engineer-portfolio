import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { profile } from '../data/profile'

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
            Highlights
          </p>
          <h2
            id="achievements-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Recognition and Achievements
          </h2>
        </motion.div>

        <div className="mt-10 space-y-5">
          {profile.achievements.map((item) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="surface-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(0,120,212,0.18),transparent_68%)]"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#22D3EE]/30 bg-[#0078D4]/15 text-[#22D3EE]">
                  <Award className="h-7 w-7" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      {item.category}
                    </span>
                    <span className="text-white/20">·</span>
                    <span className="font-mono text-xs text-[#A1A1AA]">{item.year}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.035] px-3 py-1 text-xs font-medium text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
