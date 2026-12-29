import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { handleResumeAction } from '../utils/resume'

function AzurePipelineIllustration() {
  return (
    <div className="relative w-full">
      {/* Subtle atmospheric glow behind pipeline canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(0,120,212,0.18),transparent_68%)] blur-2xl"
      />

      <div className="surface-card relative overflow-hidden rounded-2xl p-4 sm:p-5">
        {/* Top window bar */}
        <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]/60" />
            <span className="ml-2 font-mono text-[11px] text-[#A1A1AA]">
              azure-lakehouse-pipeline.flow
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]/90">
            Medallion Architecture
          </span>
        </div>

        {/* Original Animated SVG Data Flow Diagram */}
        <svg
          viewBox="0 0 600 410"
          className="h-auto w-full"
          role="img"
          aria-label="Animated Azure data engineering architecture showing SQL Server, REST APIs, and SFTP flowing through Azure Data Factory, ADLS Gen2, Azure Databricks, PySpark, Delta Lake, and Analytics."
        >
          <defs>
            <linearGradient id="flowAzure" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0078D4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="nodeFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#162238" />
              <stop offset="100%" stopColor="#0D1628" />
            </linearGradient>
            <linearGradient id="nodeAzure" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F2D4E" />
              <stop offset="100%" stopColor="#0B1F38" />
            </linearGradient>
            <linearGradient id="nodeSpark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2A2218" />
              <stop offset="100%" stopColor="#15141A" />
            </linearGradient>
            <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle Lane Labels */}
          <text x="20" y="24" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
            SOURCES
          </text>
          <text x="195" y="24" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
            INGEST &amp; LAND
          </text>
          <text x="380" y="24" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
            TRANSFORM &amp; SERVE
          </text>

          {/* Static connector tracks */}
          <g fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="1.75">
            <path id="p-sql-adf" d="M 146 78 C 174 78, 174 128, 198 128" />
            <path id="p-api-adf" d="M 146 156 C 174 156, 174 140, 198 140" />
            <path id="p-sftp-adf" d="M 146 234 C 174 234, 174 152, 198 152" />
            <path id="p-adf-adls" d="M 272 184 L 272 224" />
            <path id="p-adls-dbx" d="M 346 259 C 370 259, 370 112, 394 112" />
            <path id="p-dbx-pyspark" d="M 484 144 L 484 176" />
            <path id="p-pyspark-delta" d="M 484 228 L 484 260" />
            <path id="p-delta-analytics" d="M 484 316 L 484 344" />
            {/* Return / Audit Governance link */}
            <path
              id="p-meta"
              d="M 272 294 C 272 368, 340 374, 394 374"
              strokeDasharray="4 5"
              stroke="rgba(34,211,238,0.25)"
            />
          </g>

          {/* Animated Flow Streams */}
          <g fill="none" stroke="url(#flowAzure)" strokeWidth="1.8" strokeLinecap="round" opacity="0.88">
            <path d="M 146 78 C 174 78, 174 128, 198 128" className="animate-dash-stream" />
            <path d="M 146 156 C 174 156, 174 140, 198 140" className="animate-dash-stream" />
            <path d="M 146 234 C 174 234, 174 152, 198 152" className="animate-dash-stream" />
            <path d="M 272 184 L 272 224" className="animate-dash-stream" />
            <path d="M 346 259 C 370 259, 370 112, 394 112" className="animate-dash-stream" />
            <path d="M 484 144 L 484 176" className="animate-dash-stream" />
            <path d="M 484 228 L 484 260" className="animate-dash-stream" />
            <path d="M 484 316 L 484 344" className="animate-dash-stream" />
          </g>

          {/* Animated Data Particles */}
          <g filter="url(#glowSoft)">
            <circle r="3.2" fill="#22D3EE">
              <animateMotion dur="2.6s" repeatCount="indefinite" path="M 146 78 C 174 78, 174 128, 198 128" />
            </circle>
            <circle r="3.2" fill="#3898EC">
              <animateMotion dur="2.3s" begin="0.7s" repeatCount="indefinite" path="M 146 156 C 174 156, 174 140, 198 140" />
            </circle>
            <circle r="3.2" fill="#22D3EE">
              <animateMotion dur="2.8s" begin="1.2s" repeatCount="indefinite" path="M 146 234 C 174 234, 174 152, 198 152" />
            </circle>
            <circle r="3.4" fill="#22D3EE">
              <animateMotion dur="1.7s" begin="0.3s" repeatCount="indefinite" path="M 272 184 L 272 224" />
            </circle>
            <circle r="3.6" fill="#38BDF8">
              <animateMotion dur="2.7s" begin="0.5s" repeatCount="indefinite" path="M 346 259 C 370 259, 370 112, 394 112" />
            </circle>
            <circle r="3.2" fill="#F59E0B">
              <animateMotion dur="1.5s" begin="0.2s" repeatCount="indefinite" path="M 484 144 L 484 176" />
            </circle>
            <circle r="3.2" fill="#22D3EE">
              <animateMotion dur="1.6s" begin="0.9s" repeatCount="indefinite" path="M 484 228 L 484 260" />
            </circle>
            <circle r="3.2" fill="#60A5FA">
              <animateMotion dur="1.5s" begin="1.4s" repeatCount="indefinite" path="M 484 316 L 484 344" />
            </circle>
          </g>

          {/* SOURCE NODES */}
          <g>
            {/* SQL Server */}
            <rect x="20" y="50" width="126" height="56" rx="10" fill="url(#nodeFill)" stroke="rgba(255,255,255,0.12)" />
            <rect x="32" y="65" width="16" height="26" rx="3" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
            <line x1="32" y1="73" x2="48" y2="73" stroke="#94A3B8" strokeWidth="1.3" />
            <line x1="32" y1="82" x2="48" y2="82" stroke="#94A3B8" strokeWidth="1.3" />
            <text x="58" y="75" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              SQL Server
            </text>
            <text x="58" y="91" fill="#A1A1AA" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
              On-Prem / SHIR
            </text>

            {/* REST APIs */}
            <rect x="20" y="128" width="126" height="56" rx="10" fill="url(#nodeFill)" stroke="rgba(255,255,255,0.12)" />
            <circle cx="40" cy="156" r="10" fill="none" stroke="#22D3EE" strokeWidth="1.4" opacity="0.85" />
            <path d="M36 156h8M40 152v8" stroke="#22D3EE" strokeWidth="1.3" />
            <text x="58" y="153" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              REST APIs
            </text>
            <text x="58" y="169" fill="#A1A1AA" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
              JSON Payloads
            </text>

            {/* SFTP */}
            <rect x="20" y="206" width="126" height="56" rx="10" fill="url(#nodeFill)" stroke="rgba(255,255,255,0.12)" />
            <path d="M33 226h14l3 3v14a2 2 0 0 1-2 2H33a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
            <line x1="35" y1="236" x2="45" y2="236" stroke="#94A3B8" strokeWidth="1.3" />
            <text x="58" y="231" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              SFTP
            </text>
            <text x="58" y="247" fill="#A1A1AA" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
              Flat Files / Batch
            </text>
          </g>

          {/* INGEST & STORAGE */}
          <g>
            {/* Azure Data Factory */}
            <rect x="198" y="96" width="148" height="88" rx="12" fill="url(#nodeAzure)" stroke="rgba(0,120,212,0.55)" strokeWidth="1.2" />
            <rect x="212" y="110" width="28" height="28" rx="7" fill="rgba(0,120,212,0.22)" />
            <path d="M220 128l4-8 4 5 5-7 3 10" fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="249" y="122" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Azure Data Factory
            </text>
            <text x="249" y="136" fill="#7DD3FC" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Orchestration
            </text>
            <text x="212" y="160" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">
              Parameterized pipelines,
            </text>
            <text x="212" y="173" fill="#94A3B8" fontSize="9.2" fontFamily="Inter, sans-serif">
              event triggers &amp; watermark loads
            </text>

            {/* ADLS Gen2 */}
            <rect x="198" y="224" width="148" height="70" rx="12" fill="url(#nodeFill)" stroke="rgba(34,211,238,0.4)" strokeWidth="1.15" />
            <rect x="212" y="238" width="26" height="26" rx="6" fill="rgba(34,211,238,0.14)" />
            <path d="M219 255c2-4 10-4 12 0M221 247h8" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
            <text x="246" y="249" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              ADLS Gen2
            </text>
            <text x="246" y="263" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Bronze Raw Zone
            </text>
            <text x="212" y="282" fill="#94A3B8" fontSize="9.1" fontFamily="JetBrains Mono, monospace">
              RBAC · Key Vault secured
            </text>
          </g>

          {/* TRANSFORM & SERVE */}
          <g>
            {/* Azure Databricks */}
            <rect x="394" y="76" width="180" height="68" rx="12" fill="url(#nodeSpark)" stroke="rgba(245,158,11,0.42)" strokeWidth="1.15" />
            <rect x="408" y="92" width="26" height="26" rx="6" fill="rgba(245,158,11,0.16)" />
            <path d="M415 101l6-3.5 6 3.5-6 3.5-6-3.5Zm0 6.5l6 3.5 6-3.5" fill="none" stroke="#FBBF24" strokeWidth="1.4" strokeLinejoin="round" />
            <text x="442" y="102" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Azure Databricks
            </text>
            <text x="442" y="116" fill="#FCD34D" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Distributed Lakehouse
            </text>
            <text x="408" y="133" fill="#A1A1AA" fontSize="9" fontFamily="Inter, sans-serif">
              Autoscaling clusters · DQ rules
            </text>

            {/* PySpark */}
            <rect x="394" y="176" width="180" height="52" rx="10" fill="url(#nodeFill)" stroke="rgba(255,255,255,0.13)" />
            <text x="412" y="199" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              PySpark
            </text>
            <text x="412" y="214" fill="#A1A1AA" fontSize="9.1" fontFamily="JetBrains Mono, monospace">
              Cleanse · Dedupe · Validate
            </text>
            <rect x="524" y="189" width="38" height="20" rx="5" fill="rgba(0,120,212,0.2)" />
            <text x="532" y="202" fill="#7DD3FC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              SQL
            </text>

            {/* Delta Lake */}
            <rect x="394" y="260" width="180" height="56" rx="10" fill="url(#nodeFill)" stroke="rgba(34,211,238,0.42)" />
            <polygon points="417,276 427,295 407,295" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeLinejoin="round" />
            <text x="438" y="284" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Delta Lake
            </text>
            <text x="438" y="300" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Silver → Gold ACID Tables
            </text>

            {/* Analytics */}
            <rect x="394" y="344" width="180" height="50" rx="10" fill="url(#nodeAzure)" stroke="rgba(96,165,250,0.45)" />
            <g transform="translate(410, 358)">
              <rect x="0" y="12" width="4" height="10" rx="1" fill="#60A5FA" />
              <rect x="6" y="7" width="4" height="15" rx="1" fill="#38BDF8" />
              <rect x="12" y="2" width="4" height="20" rx="1" fill="#22D3EE" />
            </g>
            <text x="438" y="366" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Analytics
            </text>
            <text x="438" y="381" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Reporting &amp; BI Ready
            </text>
          </g>

          {/* Compact Security / Governance Footnote */}
          <rect x="20" y="328" width="148" height="66" rx="10" fill="rgba(16,24,39,0.65)" stroke="rgba(255,255,255,0.08)" />
          <text x="34" y="349" fill="#34D399" fontSize="9.2" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            SECURITY &amp; RELIABILITY
          </text>
          <text x="34" y="366" fill="#CBD5E1" fontSize="9.2" fontFamily="Inter, sans-serif">
            Azure Key Vault · RBAC
          </text>
          <text x="34" y="381" fill="#94A3B8" fontSize="9" fontFamily="Inter, sans-serif">
            Quarantine · Retries · CI/CD
          </text>
        </svg>

        {/* Bottom concise metrics strip */}
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3">
          <div className="rounded-lg bg-white/[0.025] px-2.5 py-2 text-center">
            <div className="font-display text-sm font-semibold text-white">~35%</div>
            <div className="text-[10.5px] text-[#A1A1AA]">Faster Runs</div>
          </div>
          <div className="rounded-lg bg-white/[0.025] px-2.5 py-2 text-center">
            <div className="font-display text-sm font-semibold text-[#22D3EE]">~40%</div>
            <div className="text-[10.5px] text-[#A1A1AA]">Less Overhead</div>
          </div>
          <div className="rounded-lg bg-white/[0.025] px-2.5 py-2 text-center">
            <div className="font-display text-sm font-semibold text-white">~20%</div>
            <div className="text-[10.5px] text-[#A1A1AA]">Cost Savings</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero({ onNotify }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const onDownloadResume = () => {
    handleResumeAction({
      path: profile.resumePath,
      mode: 'download',
      onMissing: (msg) => onNotify?.(msg, 'error'),
      onSuccess: (msg) => onNotify?.(msg, 'success'),
    })
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle atmospheric Azure radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(0,120,212,0.22),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.08),transparent_68%)] blur-2xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
            {profile.location} · Open to Europe
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]"
          >
            {profile.headline}
          </h1>

          <p className="mt-4 font-display text-base font-medium leading-snug text-zinc-200 sm:text-lg">
            {profile.titleLine}
          </p>

          <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
            {profile.heroDescription.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Highlight Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.heroBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-white/[0.09] bg-white/[0.035] px-2.5 py-1 text-xs font-medium text-zinc-200"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-primary px-5 py-2.5 text-sm"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="btn-secondary px-5 py-2.5 text-sm"
            >
              <Download className="h-4 w-4 text-[#22D3EE]" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#A1A1AA]" />
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <AzurePipelineIllustration />
        </motion.div>
      </div>
    </section>
  )
}
