import { motion } from 'framer-motion'

/** Animated grid + slow gradient orbs (cyber / neural ambience) */
export default function AIGridBackground({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 217, 255, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 217, 255, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
        }}
      />
      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[70%] h-[70%] rounded-full bg-violet-600/20 blur-[120px]"
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-1/4 -right-1/4 w-[60%] h-[60%] rounded-full bg-cyan-500/15 blur-[100px]"
        animate={{ opacity: [0.2, 0.4, 0.2], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] rounded-full bg-primary/10 blur-[90px]"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-violet-900/[0.04]"
        animate={{ opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
