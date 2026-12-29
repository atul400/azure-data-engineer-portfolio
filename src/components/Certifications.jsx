import { motion } from 'framer-motion'
import { BadgeCheck, Clock } from 'lucide-react'
import { FaMicrosoft } from 'react-icons/fa6'
import { SiDatabricks } from 'react-icons/si'
import { certifications } from '../data/certifications'

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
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
            Credentials
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Certifications
          </h2>
          <p className="mt-3 text-[15px] text-[#A1A1AA]">
            Industry credentials validating cloud data engineering expertise across Microsoft Azure
            and Databricks.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((cert, idx) => {
            const isAzure = cert.id === 'dp-203'
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="surface-card-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                        isAzure
                          ? 'border-[#0078D4]/35 bg-[#0078D4]/14 text-[#38BDF8]'
                          : 'border-amber-400/30 bg-amber-500/12 text-amber-300'
                      }`}
                    >
                      {isAzure ? (
                        <FaMicrosoft className="h-5 w-5" />
                      ) : (
                        <SiDatabricks className="h-5 w-5" />
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        cert.isCompleted
                          ? 'border border-emerald-400/30 bg-emerald-500/12 text-emerald-300'
                          : 'border border-amber-400/30 bg-amber-500/12 text-amber-200'
                      }`}
                    >
                      {cert.isCompleted ? (
                        <BadgeCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      {cert.status}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {cert.title}
                  </h3>
                  <div className="mt-2 inline-flex rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs font-medium text-[#22D3EE]">
                    Certification: {cert.code}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.domains.map((domain) => (
                      <span
                        key={domain}
                        className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
