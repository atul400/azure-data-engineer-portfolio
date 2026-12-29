import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesInitialized,
  useNodesState,
  useReactFlow,
} from '@xyflow/react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Maximize2,
  MousePointerClick,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { architectures, categoryMeta } from '../data/architecture'
import ArchitectureNode from './ArchitectureNode'

const nodeTypes = {
  architectureNode: ArchitectureNode,
}

const edgeDefaults = {
  type: 'smoothstep',
  labelStyle: {
    fill: '#CBD5E1',
    fontSize: 10,
    fontFamily: 'JetBrains Mono, monospace',
    fontWeight: 500,
  },
  labelBgStyle: {
    fill: '#0A101F',
    fillOpacity: 0.9,
  },
  labelBgPadding: [6, 3],
  labelBgBorderRadius: 4,
}

const fitOptions = {
  padding: 0.12,
  minZoom: 0.12,
  maxZoom: 1.2,
}

function ArchitectureCanvas({ architecture, selectedNodeId, onSelectNode }) {
  const initialNodes = useMemo(
    () =>
      architecture.nodes.map((node) => ({
        ...node,
        selected: node.id === selectedNodeId,
      })),
    // Initialize once per mounted tab key so dragged positions are preserved.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [architecture.id]
  )

  const initialEdges = useMemo(
    () =>
      architecture.edges.map((edge) => ({
        ...edgeDefaults,
        ...edge,
      })),
    [architecture.edges]
  )

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const nodesInitialized = useNodesInitialized()
  const { fitView, zoomIn, zoomOut } = useReactFlow()

  useEffect(() => {
    if (!nodesInitialized) return
    const raf = requestAnimationFrame(() => {
      fitView({ ...fitOptions, duration: 0 })
    })
    return () => cancelAnimationFrame(raf)
  }, [nodesInitialized, fitView])

  // Sync visual selection ring without resetting dragged node positions
  useEffect(() => {
    setNodes((prev) =>
      prev.map((node) => ({
        ...node,
        selected: node.id === selectedNodeId,
      }))
    )
  }, [selectedNodeId, setNodes])

  const handleReset = useCallback(() => {
    const defaultNode =
      architecture.nodes.find((n) => n.data.category === 'ingestion') ||
      architecture.nodes[0]
    setNodes(
      architecture.nodes.map((node) => ({
        ...node,
        selected: node.id === defaultNode?.id,
      }))
    )
    setEdges(architecture.edges.map((edge) => ({ ...edgeDefaults, ...edge })))
    if (defaultNode) {
      onSelectNode(defaultNode.id)
    }
    setTimeout(() => {
      fitView({ ...fitOptions, duration: 280 })
    }, 40)
  }, [architecture, fitView, onSelectNode, setEdges, setNodes])

  const handleNodeClick = useCallback(
    (_, node) => {
      onSelectNode(node.id)
    },
    [onSelectNode]
  )

  return (
    <div className="relative h-[430px] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0A101F] sm:h-[490px]">
      {/* Custom Top-Right Diagram Action Toolbar */}
      <div className="pointer-events-auto absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#0D1628]/90 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => zoomIn({ duration: 200 })}
          aria-label="Zoom in diagram"
          title="Zoom in"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => zoomOut({ duration: 200 })}
          aria-label="Zoom out diagram"
          title="Zoom out"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => fitView({ ...fitOptions, duration: 240 })}
          aria-label="Fit diagram to screen"
          title="Fit to screen"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
        <span className="mx-0.5 h-4 w-px bg-white/10" />
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-zinc-200 transition-colors hover:bg-white/[0.08] hover:text-white"
          title="Reset diagram layout"
        >
          <RotateCcw className="h-3 w-3 text-[#22D3EE]" />
          <span className="hidden sm:inline">Reset Diagram</span>
        </button>
      </div>

      {/* Interactive Hint */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 hidden sm:inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#0D1628]/85 px-2.5 py-1 text-[11px] text-[#A1A1AA] backdrop-blur-md">
        <MousePointerClick className="h-3 w-3 text-[#22D3EE]" />
        <span>Click any component to inspect · Drag to pan or rearrange</span>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={fitOptions}
        minZoom={0.12}
        maxZoom={1.7}
        zoomOnScroll={false}
        zoomOnPinch
        panOnDrag
        proOptions={{ hideAttribution: false }}
      >
        <Background color="rgba(148, 163, 184, 0.14)" gap={24} size={1} />
        <Controls showInteractive={false} className="!bottom-3 !left-3" />
        <MiniMap
          className="!bottom-3 !right-3 hidden md:block"
          pannable
          zoomable
          nodeColor={(n) => categoryMeta[n.data?.category]?.color || '#0078D4'}
          maskColor="rgba(8, 13, 25, 0.65)"
        />
      </ReactFlow>
    </div>
  )
}

export default function Architecture({ activeTab, onChangeTab }) {
  const currentArchitecture = architectures[activeTab] || architectures.banking
  const [selectedByTab, setSelectedByTab] = useState({
    banking: 'b-adf',
    insurance: 'i-adf',
  })

  const selectedNodeId =
    selectedByTab[activeTab] ||
    currentArchitecture.nodes.find((n) => n.data.category === 'ingestion')?.id ||
    currentArchitecture.nodes[0]?.id

  const handleSelectNode = useCallback(
    (nodeId) => {
      setSelectedByTab((prev) => ({
        ...prev,
        [activeTab]: nodeId,
      }))
    },
    [activeTab]
  )

  const selectedNode =
    currentArchitecture.nodes.find((n) => n.id === selectedNodeId) ||
    currentArchitecture.nodes[0]

  const activeCategory = categoryMeta[selectedNode?.data?.category] || categoryMeta.ingestion

  const legendItems = [
    categoryMeta.source,
    categoryMeta.ingestion,
    categoryMeta.storage,
    categoryMeta.processing,
    categoryMeta.security,
    ...(activeTab === 'insurance' ? [categoryMeta.quarantine] : []),
    categoryMeta.consumption,
  ]

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative py-20 sm:py-24"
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
              Interactive Blueprint
            </p>
            <h2
              id="architecture-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Inside My Azure Data Engineering Architecture
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] text-[#A1A1AA]">
              Explore end-to-end production flows built with Azure Data Factory, ADLS Gen2,
              Databricks, PySpark, and Delta Lake. Select any node to inspect its role.
            </p>
          </div>

          {/* Two Architecture Tabs */}
          <div
            role="tablist"
            aria-label="Select Azure architecture diagram"
            className="inline-flex rounded-xl border border-white/[0.08] bg-white/[0.03] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'banking'}
              onClick={() => onChangeTab('banking')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeTab === 'banking'
                  ? 'bg-[#0078D4] text-white shadow-sm'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Banking Data Platform
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'insurance'}
              onClick={() => onChangeTab('insurance')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeTab === 'insurance'
                  ? 'bg-[#0078D4] text-white shadow-sm'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Insurance Claims &amp; Policy
            </button>
          </div>
        </motion.div>

        {/* Legend & Diagram Wrapper */}
        <div className="surface-card mt-8 rounded-2xl p-4 sm:p-5">
          <div className="mb-4 flex flex-col gap-3 border-b border-white/[0.07] pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                {currentArchitecture.label}
              </h3>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">{currentArchitecture.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {legendItems.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[11px] text-zinc-300"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Interactive Canvas */}
            <div className="lg:col-span-8">
              <ReactFlowProvider>
                <ArchitectureCanvas
                  key={activeTab}
                  architecture={currentArchitecture}
                  selectedNodeId={selectedNodeId}
                  onSelectNode={handleSelectNode}
                />
              </ReactFlowProvider>
            </div>

            {/* Selected Node Technical Inspector */}
            <div className="surface-panel flex flex-col rounded-xl p-5 lg:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    color: activeCategory.color,
                    backgroundColor: activeCategory.bg,
                    border: `1px solid ${activeCategory.border}`,
                  }}
                >
                  {activeCategory.label}
                </span>
                <span className="font-mono text-[10px] text-[#71717A]">
                  Selected Component
                </span>
              </div>

              <h4 className="mt-3 font-display text-xl font-bold text-white">
                {selectedNode.data.title}
              </h4>
              <p className="mt-0.5 font-mono text-xs text-[#22D3EE]">
                {selectedNode.data.subtitle}
              </p>

              <div className="mt-4 border-t border-white/[0.07] pt-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Purpose
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {selectedNode.data.purpose}
                </p>
              </div>

              <div className="mt-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Responsibilities
                </div>
                <ul className="mt-2 space-y-2">
                  {selectedNode.data.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                {selectedNode.data.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Quick Component Switcher Pills */}
              <div className="mt-auto border-t border-white/[0.07] pt-4">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Jump to Component
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentArchitecture.nodes.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      className={`rounded-md px-2 py-1 text-[10.5px] font-medium transition-colors ${
                        node.id === selectedNodeId
                          ? 'bg-[#0078D4] text-white'
                          : 'bg-white/[0.04] text-[#A1A1AA] hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {node.data.title.replace('ADLS Gen2 — ', 'ADLS ').replace('Delta Lake — ', 'Delta ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
