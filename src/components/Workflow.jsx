import { motion } from 'framer-motion'
import { workflowSteps } from '../data/skills'

export default function Workflow() {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="relative bg-[#101827]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
            Engineering Methodology
          </p>
          <h2
            id="workflow-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            How I Build Production Data Pipelines
          </h2>
          <p className="mt-3 text-[15px] text-[#A1A1AA]">
            A structured 10-step delivery lifecycle from initial stakeholder alignment to monitored
            production deployment in Azure.
          </p>
        </motion.div>

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {workflowSteps.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="surface-card-interactive relative flex flex-col rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                  STEP {item.step}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0078D4]" />
              </div>
              <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
