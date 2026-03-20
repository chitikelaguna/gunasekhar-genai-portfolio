import { motion } from 'framer-motion'

const labels = ['LLM', 'Backend', 'Data', 'LLMOps', 'Security', 'Tools']

export default function SkillsFlowDiagram() {
  return (
    <div className="relative mb-10 hidden lg:flex flex-col items-center gap-3" aria-hidden>
      <div className="relative w-full max-w-4xl h-1 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-cyan-400"
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 h-2 w-16 rounded-full bg-cyan-400/70 blur-md"
          animate={{ left: ['0%', 'calc(100% - 4rem)'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      </div>
      <div className="flex justify-between w-full max-w-4xl px-1">
        {labels.map((label, i) => (
          <motion.span
            key={label}
            className="text-[10px] font-mono uppercase tracking-wider text-slate-500"
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * i }}
          >
            {label}
          </motion.span>
        ))}
      </div>
    </div>
  )
}
