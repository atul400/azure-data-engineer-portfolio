import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects({ onSelectArchitecture }) {
  const handleOpenArchitecture = (tabId) => {
    onSelectArchitecture?.(tabId)
    const section = document.getElementById('architecture')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#101827]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
            Case Studies
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Featured Data Engineering Projects
          </h2>
          <p className="mt-3 text-[15px] text-[#A1A1AA]">
            Production-grade Azure lakehouse platforms built for regulated banking and insurance
            workloads — focused on scalability, data quality, security, and cost efficiency.
          </p>
        </motion.div>

        <div className="mt-10 space-y-8">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenArchitecture={handleOpenArchitecture}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
