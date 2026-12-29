import { Handle, Position } from '@xyflow/react'
import {
  BarChart3,
  Database,
  FileSpreadsheet,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { categoryMeta } from '../data/architecture'

const iconRegistry = {
  database: Database,
  api: Globe,
  file: FileSpreadsheet,
  shield: ShieldCheck,
  workflow: Workflow,
  lake: HardDrive,
  spark: Sparkles,
  delta: Layers,
  analytics: BarChart3,
  key: KeyRound,
  alert: ShieldAlert,
}

export default function ArchitectureNode({ data, selected }) {
  const category = categoryMeta[data.category] || categoryMeta.ingestion
  const Icon = iconRegistry[data.icon] || Workflow

  return (
    <div
      className="group relative w-[232px] cursor-pointer rounded-xl px-3.5 py-3 text-left transition-all duration-150"
      style={{
        background: selected
          ? 'linear-gradient(180deg, rgba(22, 36, 62, 0.98) 0%, rgba(13, 22, 40, 0.98) 100%)'
          : 'linear-gradient(180deg, rgba(17, 26, 44, 0.95) 0%, rgba(11, 17, 30, 0.96) 100%)',
        border: `1px solid ${selected ? '#22D3EE' : category.border}`,
        boxShadow: selected
          ? `0 0 0 2px rgba(34, 211, 238, 0.25), 0 16px 32px -16px rgba(0, 0, 0, 0.9)`
          : '0 10px 24px -16px rgba(0, 0, 0, 0.85)',
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2.5 !w-2.5 !border-2 !border-[#0A101F]"
        style={{ backgroundColor: category.color }}
      />

      <div className="flex items-start gap-2.5">
        <div
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: category.bg,
            color: category.color,
            border: `1px solid ${category.border}`,
          }}
        >
          <Icon className="h-4 w-4" />
        </div>

        <div className="min-w-0 flex-1">
          <div
            className="font-mono text-[9px] font-semibold uppercase tracking-wider"
            style={{ color: category.color }}
          >
            {category.label}
          </div>
          <div className="mt-0.5 font-display text-[12.5px] font-semibold leading-snug text-white">
            {data.title}
          </div>
          <div className="mt-0.5 text-[10.5px] leading-snug text-[#A1A1AA]">
            {data.subtitle}
          </div>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !border-2 !border-[#0A101F]"
        style={{ backgroundColor: category.color }}
      />
    </div>
  )
}
