import { motion } from 'framer-motion'
import { HiOutlineCube } from 'react-icons/hi2'

/**
 * Single project highlight card for Experience section — name, short description, hover glow.
 */
export default function ProjectItem({ name, description, ...motionProps }) {
  return (
    <motion.article
      className="group relative rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-4 overflow-hidden transition-colors duration-300 hover:border-primary/30 hover:shadow-[0_0_24px_rgba(0,217,255,0.12)]"
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...motionProps}
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl"
        aria-hidden
      />
      <div className="relative flex gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary group-hover:border-primary/40 transition-colors duration-300">
          <HiOutlineCube className="w-4 h-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-white text-sm mb-1">{name}</h4>
          <p className="text-xs text-slate-400 leading-snug">{description}</p>
        </div>
      </div>
    </motion.article>
  )
}
