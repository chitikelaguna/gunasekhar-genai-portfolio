import { useCallback } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import PipelineNode from './PipelineNode'

const nodeTypes = { pipeline: PipelineNode }

const PIPELINE_STEPS = [
  { id: '1', label: 'PDF / Input', tooltip: 'Document upload and parsing' },
  { id: '2', label: 'Chunking', tooltip: 'Semantic or fixed-size chunking' },
  { id: '3', label: 'Embeddings', tooltip: 'Vector embeddings (e.g. OpenAI)' },
  { id: '4', label: 'Retrieval', tooltip: 'Similarity search in vector DB' },
  { id: '5', label: 'Response / LLM', tooltip: 'Context + query → answer' },
]

const initialNodes = PIPELINE_STEPS.map((step, i) => ({
  id: step.id,
  type: 'pipeline',
  position: { x: 60 + i * 150, y: 50 },
  data: { label: step.label, tooltip: step.tooltip },
}))

const initialEdges = PIPELINE_STEPS.slice(0, -1).map((_, i) => ({
  id: `e${i}-${i + 1}`,
  source: String(i + 1),
  target: String(i + 2),
  type: 'smoothstep',
  animated: true,
  markerEnd: { type: MarkerType.ArrowClosed, color: 'rgba(0, 217, 255, 0.8)' },
  style: { stroke: 'rgba(0, 217, 255, 0.6)', strokeWidth: 2 },
}))

export default function ArchitectureFlow() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  const onConnect = useCallback(() => {}, [])

  return (
    <div className="h-[200px] w-full rounded-xl border border-white/10 bg-slate-900/50 backdrop-blur-sm overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.25 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="rgba(0,217,255,0.06)" gap={16} size={0.5} />
        <Controls className="!bottom-2 !top-auto !bg-slate-800/80 !border-slate-600" showInteractive={false} />
        <MiniMap
          nodeColor="rgba(0, 217, 255, 0.25)"
          maskColor="rgba(11, 15, 23, 0.9)"
          className="!bg-slate-800/80 !border-slate-600"
        />
      </ReactFlow>
    </div>
  )
}
