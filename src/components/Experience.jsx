import { motion } from 'framer-motion'
import { Building2, Calendar, CheckCircle2, MapPin, TrendingUp } from 'lucide-react'
import { profile } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
            Career Timeline
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Professional Experience
          </h2>
        </motion.div>

        <div className="mt-10 space-y-6">
          {profile.experience.map((role) => (
            <motion.article
              key={`${role.company}-${role.position}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              {/* Header */}
              <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#0078D4]/30 bg-[#0078D4]/12 text-[#22D3EE]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {role.position}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-300">
                      <span className="font-semibold text-[#38BDF8]">{role.company}</span>
                      <span className="text-white/20">·</span>
                      <span className="inline-flex items-center gap-1 text-[#A1A1AA]">
                        <MapPin className="h-3.5 w-3.5" />
                        {role.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200">
                    <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" />
                    {role.duration}
                  </span>
                  <span className="rounded-full border border-[#0078D4]/30 bg-[#0078D4]/12 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
                    {role.domain}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="mt-6 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {role.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Measured Impact
                  </h4>
                  <div className="mt-4 space-y-3">
                    {role.achievements.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-2xl font-bold text-white">
                            {item.metric}
                          </span>
                          <TrendingUp className="h-4 w-4 text-[#22D3EE]" />
                        </div>
                        <div className="mt-1 text-sm font-medium text-zinc-200">{item.title}</div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                      </div>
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
