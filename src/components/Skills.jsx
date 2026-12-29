import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Workflow,
} from 'lucide-react'
import { skillCategories } from '../data/skills'

const categoryIcons = {
  azure: Cloud,
  'big-data': Cpu,
  programming: Code2,
  databases: Database,
  devops: GitBranch,
  concepts: Workflow,
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-[#101827]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Technical Skills
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] text-[#A1A1AA]">
              Production tooling and engineering patterns across Microsoft Azure, Databricks,
              distributed batch processing, relational databases, and CI/CD delivery.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#0078D4] text-white'
                  : 'border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] hover:text-white hover:border-white/18'
              }`}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#0078D4] text-white'
                    : 'border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] hover:text-white hover:border-white/18'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skill Cards Grid */}
        <div
          className={`mt-10 grid gap-5 ${
            selectedCategory === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {visibleCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] || Cloud
            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
                className="surface-card-interactive flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0078D4]/12 text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    {category.skills.length} tools
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {category.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.075] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-[#22D3EE]/35 hover:bg-[#0078D4]/12 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
