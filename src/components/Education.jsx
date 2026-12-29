import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { profile } from '../data/profile'

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative bg-[#101827]/45 py-20 sm:py-24"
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
            Academic Foundation
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Education
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {profile.education.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="surface-card-interactive rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0078D4]/30 bg-[#0078D4]/12 text-[#22D3EE]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-right">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    GPA
                  </div>
                  <div className="font-display text-base font-bold text-white">{edu.score}</div>
                </div>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#38BDF8]">{edu.institution}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{edu.focus}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
