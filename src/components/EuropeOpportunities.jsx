import { motion } from 'framer-motion'
import { Globe2, MapPin } from 'lucide-react'
import { profile } from '../data/profile'

export default function EuropeOpportunities() {
  const { heading, description, targetCountries, focusSkills } = profile.europeOpportunities

  return (
    <section
      id="europe"
      aria-labelledby="europe-heading"
      className="relative bg-[#101827]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="surface-card overflow-hidden rounded-2xl p-6 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
                <Globe2 className="h-4 w-4" />
                <span>European Career Focus</span>
              </div>
              <h2
                id="europe-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#A1A1AA]">
                {description}
              </p>

              <div className="mt-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Core Technical Focus
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {focusSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#0078D4]/30 bg-[#0078D4]/12 px-3 py-1 font-mono text-xs font-medium text-[#BAE6FD]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-6">
              {targetCountries.map((country) => (
                <div
                  key={country.code}
                  className="surface-panel flex flex-col justify-between rounded-xl p-4 transition-colors hover:border-[#22D3EE]/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#22D3EE]">
                      {country.code}
                    </span>
                    <MapPin className="h-3.5 w-3.5 text-[#A1A1AA]" />
                  </div>
                  <div className="mt-4">
                    <div className="font-display text-base font-semibold text-white">
                      {country.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#A1A1AA]">{country.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
