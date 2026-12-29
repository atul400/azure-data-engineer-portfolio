import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react'

export default function ProjectCard({ project, index, onOpenArchitecture }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="surface-card flex flex-col rounded-2xl p-6 sm:p-8"
    >
      {/* Top Meta */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-[#22D3EE]">
            PROJECT {project.number}
          </span>
          <span className="text-white/20">·</span>
          <span className="text-xs font-medium text-[#A1A1AA]">{project.industry}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[#0078D4]/30 bg-[#0078D4]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#7DD3FC]">
            {project.impactMetric} {project.impactLabel}
          </span>
          {project.secondaryMetric && (
            <span className="rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-zinc-200">
              {project.secondaryMetric} {project.secondaryLabel}
            </span>
          )}
        </div>
      </div>

      {/* Title & Overview */}
      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white">
        {project.title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">{project.overview}</p>

      {/* Main Content Split */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left Details */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Business Problem
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              {project.businessProblem}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Source Systems
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.sourceSystems.map((source) => (
                <span
                  key={source}
                  className="rounded-md border border-white/[0.075] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Key Contributions
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Technologies Used
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#0078D4]/28 bg-[#0078D4]/10 px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#BAE6FD]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Pipeline Flow */}
        <div className="surface-panel flex flex-col justify-between rounded-xl p-5 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                <Layers className="h-3.5 w-3.5 text-[#22D3EE]" />
                Pipeline Architecture
              </span>
              <span className="font-mono text-[10px] text-[#71717A]">End-to-end flow</span>
            </div>

            <div className="flex flex-col items-stretch">
              {project.architectureFlow.map((node, i) => {
                const isQuarantine = node.stage === 'Quarantine'
                return (
                  <div key={`${project.id}-${node.stage}`} className="flex flex-col items-center">
                    <div
                      className={`w-full rounded-lg border px-3.5 py-2 text-center ${
                        isQuarantine
                          ? 'border-red-400/25 bg-red-500/8'
                          : 'border-white/[0.08] bg-[#0B1222]/90'
                      }`}
                    >
                      <div
                        className={`font-mono text-[9.5px] uppercase tracking-wider ${
                          isQuarantine ? 'text-red-300' : 'text-[#22D3EE]'
                        }`}
                      >
                        {node.stage}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-white">{node.label}</div>
                    </div>
                    {i < project.architectureFlow.length - 1 && (
                      <ArrowDown className="my-1 h-3.5 w-3.5 text-white/30" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenArchitecture?.(project.architectureTab)}
            className="btn-secondary mt-5 w-full px-4 py-2.5 text-xs font-medium"
          >
            <span>Inspect Interactive Architecture</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
