import { motion, AnimatePresence } from 'framer-motion'
import {
  HiChevronDown,
  HiChevronUp,
  HiOutlineServerStack,
  HiOutlineCpuChip,
  HiOutlineSparkles,
  HiOutlineCircleStack,
  HiOutlineCloudArrowUp,
  HiOutlineChartBar,
} from 'react-icons/hi2'
import ProjectItem from './ProjectItem'

const CONTRIBUTION_ICONS = {
  backend: HiOutlineServerStack,
  ai: HiOutlineCpuChip,
  database: HiOutlineCircleStack,
  performance: HiOutlineChartBar,
  cloud: HiOutlineCloudArrowUp,
}

const FALLBACK_ICON = HiOutlineSparkles

function getContributionIcon(key) {
  return CONTRIBUTION_ICONS[key] || FALLBACK_ICON
}

/**
 * Single experience entry — accordion card with header, summary, contributions (with icons), and project cards.
 */
export default function ExperienceCard({
  company,
  role,
  type,
  period,
  location,
  summary,
  contributions = [],
  contributionIcons = [],
  projects = [],
  isExpanded,
  onToggle,
  variants,
  ...motionProps
}) {
  return (
    <motion.div className="relative" variants={variants} {...motionProps}>
      <motion.div
        className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden cursor-pointer select-none"
        layout
        initial={false}
        animate={{
          borderColor: isExpanded ? 'rgba(0, 217, 255, 0.35)' : 'rgba(255,255,255,0.1)',
          boxShadow: isExpanded
            ? '0 0 32px rgba(0, 217, 255, 0.12)'
            : '0 4px 24px rgba(0,0,0,0.15)',
        }}
        transition={{ duration: 0.25 }}
        onClick={onToggle}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white">{company}</h3>
            <p className="text-primary font-medium text-sm sm:text-base mt-0.5">{role}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                {type}
              </span>
              <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary tabular-nums">
                {period}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] text-slate-400">
                {location}
              </span>
            </div>
          </div>
          <motion.span
            className="shrink-0 p-2 rounded-xl text-slate-400 hover:bg-white/10 hover:text-primary transition-colors"
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            aria-hidden
          >
            {isExpanded ? <HiChevronUp className="w-5 h-5" /> : <HiChevronDown className="w-5 h-5" />}
          </motion.span>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-white/10 overflow-hidden"
            >
              <div className="p-5 sm:p-6 pt-2 space-y-8">
                {/* Summary */}
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {summary}
                </p>

                {/* Key contributions */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                    Key contributions
                  </h4>
                  <ul className="space-y-3">
                    {contributions.map((bullet, j) => {
                      const iconKey = contributionIcons[j] || 'ai'
                      const Icon = getContributionIcon(iconKey)
                      return (
                        <motion.li
                          key={j}
                          className="flex gap-3 text-sm text-slate-400"
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * j, duration: 0.3 }}
                        >
                          <span className="mt-0.5 shrink-0 flex h-6 w-6 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                            <Icon className="w-3.5 h-3.5" aria-hidden />
                          </span>
                          <span className="leading-relaxed">{bullet}</span>
                        </motion.li>
                      )
                    })}
                  </ul>
                </div>

                {/* Projects */}
                {projects.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                      Projects
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {projects.map((proj, k) => (
                        <ProjectItem
                          key={proj.id}
                          name={proj.name}
                          description={proj.description}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 + k * 0.05 }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
