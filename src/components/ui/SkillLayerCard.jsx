import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineCpuChip,
  HiOutlineServerStack,
  HiOutlineCircleStack,
  HiOutlineChartBarSquare,
  HiOutlineShieldCheck,
  HiOutlineWrenchScrewdriver,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi2'
import { getVisibleSkills, getHiddenSkills, hasMoreSkills } from '../../data/skillLayers'

const LAYER_ICONS = {
  ai: HiOutlineCpuChip,
  backend: HiOutlineServerStack,
  database: HiOutlineCircleStack,
  llmops: HiOutlineChartBarSquare,
  security: HiOutlineShieldCheck,
  tools: HiOutlineWrenchScrewdriver,
}

const GLOW_STYLES = {
  purple: {
    border: 'border-violet-500/25 hover:border-violet-400/50',
    shadow: 'hover:shadow-[0_0_32px_rgba(139,92,246,0.2)]',
    icon: 'border-violet-500/30 bg-violet-500/10 text-violet-400',
    gradient: 'from-violet-500/5 via-transparent to-violet-500/5',
    badgeHover: 'hover:border-violet-400/40 hover:text-violet-300 hover:bg-violet-500/10',
    btn: 'text-violet-400 hover:bg-violet-500/15',
  },
  blue: {
    border: 'border-blue-500/25 hover:border-blue-400/50',
    shadow: 'hover:shadow-[0_0_32px_rgba(59,130,246,0.2)]',
    icon: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
    gradient: 'from-blue-500/5 via-transparent to-blue-500/5',
    badgeHover: 'hover:border-blue-400/40 hover:text-blue-300 hover:bg-blue-500/10',
    btn: 'text-blue-400 hover:bg-blue-500/15',
  },
  cyan: {
    border: 'border-cyan-500/25 hover:border-cyan-400/50',
    shadow: 'hover:shadow-[0_0_32px_rgba(0,217,255,0.2)]',
    icon: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
    gradient: 'from-cyan-500/5 via-transparent to-cyan-500/5',
    badgeHover: 'hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-500/10',
    btn: 'text-cyan-400 hover:bg-cyan-500/15',
  },
  pink: {
    border: 'border-pink-500/25 hover:border-pink-400/50',
    shadow: 'hover:shadow-[0_0_32px_rgba(236,72,153,0.2)]',
    icon: 'border-pink-500/30 bg-pink-500/10 text-pink-400',
    gradient: 'from-pink-500/5 via-transparent to-pink-500/5',
    badgeHover: 'hover:border-pink-400/40 hover:text-pink-300 hover:bg-pink-500/10',
    btn: 'text-pink-400 hover:bg-pink-500/15',
  },
  red: {
    border: 'border-red-500/25 hover:border-red-400/50',
    shadow: 'hover:shadow-[0_0_32px_rgba(239,68,68,0.2)]',
    icon: 'border-red-500/30 bg-red-500/10 text-red-400',
    gradient: 'from-red-500/5 via-transparent to-red-500/5',
    badgeHover: 'hover:border-red-400/40 hover:text-red-300 hover:bg-red-500/10',
    btn: 'text-red-400 hover:bg-red-500/15',
  },
  green: {
    border: 'border-emerald-500/25 hover:border-emerald-400/50',
    shadow: 'hover:shadow-[0_0_32px_rgba(16,185,129,0.2)]',
    icon: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    gradient: 'from-emerald-500/5 via-transparent to-emerald-500/5',
    badgeHover: 'hover:border-emerald-400/40 hover:text-emerald-300 hover:bg-emerald-500/10',
    btn: 'text-emerald-400 hover:bg-emerald-500/15',
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const badgeVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.03, duration: 0.3 },
  }),
}

const titleColorMap = {
  purple: 'text-violet-400',
  blue: 'text-blue-400',
  cyan: 'text-cyan-400',
  pink: 'text-pink-400',
  red: 'text-red-400',
  green: 'text-emerald-400',
}

/** Single layer card: icon, title, description, visible skills + expand for more. */
export default function SkillLayerCard({ layer, index, variants = cardVariants }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = LAYER_ICONS[layer.icon] || HiOutlineCpuChip
  const style = GLOW_STYLES[layer.glowColor] || GLOW_STYLES.cyan
  const titleColor = titleColorMap[layer.glowColor] || 'text-cyan-400'

  const visibleSkills = getVisibleSkills(layer.skills)
  const hiddenSkills = getHiddenSkills(layer.skills)
  const showMore = hasMoreSkills(layer.skills)

  return (
    <motion.article
      layout
      className={`group relative rounded-2xl border bg-white/[0.04] backdrop-blur-xl p-6 sm:p-8 overflow-hidden transition-colors duration-300 ${style.border} ${style.shadow}`}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 22 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 24, layout: { duration: 0.35 } }}
    >
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${style.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
        aria-hidden
      />

      <div className="relative">
        <div className="flex items-center gap-4 mb-4">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${style.icon}`}>
            <Icon className="w-6 h-6" aria-hidden />
          </div>
          <div>
            <h3 className={`text-xl font-bold ${titleColor}`}>{layer.title}</h3>
            <p className="text-sm text-slate-500 mt-0.5">{layer.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {visibleSkills.map((skill, i) => (
            <motion.span
              key={skill}
              custom={i}
              variants={badgeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`inline-flex rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-slate-300 transition-colors duration-200 ${style.badgeHover}`}
            >
              {skill}
            </motion.span>
          ))}

          <AnimatePresence initial={false}>
            {expanded &&
              hiddenSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ delay: i * 0.03, duration: 0.25 }}
                  className={`inline-flex rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-slate-300 transition-colors duration-200 ${style.badgeHover}`}
                >
                  {skill}
                </motion.span>
              ))}
          </AnimatePresence>
        </div>

        {showMore && (
          <motion.button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className={`mt-4 flex items-center gap-1.5 text-sm font-medium transition-colors rounded-lg px-3 py-1.5 ${style.btn}`}
            whileTap={{ scale: 0.98 }}
          >
            {expanded ? (
              <>
                <HiOutlineChevronUp className="w-4 h-4" />
                View less
              </>
            ) : (
              <>
                <HiOutlineChevronDown className="w-4 h-4" />
                View more (+{hiddenSkills.length})
              </>
            )}
          </motion.button>
        )}
      </div>
    </motion.article>
  )
}
