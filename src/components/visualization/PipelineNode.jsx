import { memo } from 'react'
import { Handle, Position } from 'reactflow'

function PipelineNode({ data }) {
  const label = data?.label ?? ''
  const tooltip = data?.tooltip ?? label

  return (
    <div
      className="px-4 py-2.5 rounded-xl border-2 border-primary/40 bg-slate-900/80 backdrop-blur-sm text-primary font-medium text-sm shadow-glow min-w-[100px] text-center transition-all duration-200 hover:border-primary hover:shadow-glow-lg hover:scale-105"
      title={tooltip}
    >
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-primary !border-0" />
      {label}
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-primary !border-0" />
    </div>
  )
}

export default memo(PipelineNode)
