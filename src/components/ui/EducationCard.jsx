import { motion } from 'framer-motion'
import { HiOutlineAcademicCap, HiOutlineBookOpen } from 'react-icons/hi2'

/**
 * Single education timeline card — degree, college, duration, description, optional certification badge.
 */
export default function EducationCard({
  degree,
  college,
  duration,
  description,
  certification,
  icon = 'cap',
  ...motionProps
}) {
  const Icon = icon === 'book' ? HiOutlineBookOpen : HiOutlineAcademicCap

  return (
    <motion.article
      className="group relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-6 overflow-hidden transition-colors duration-300 hover:border-primary/30 hover:shadow-[0_0_32px_rgba(0,217,255,0.12)]"
      whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
      {...motionProps}
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        aria-hidden
      />
      <div className="relative flex gap-4 sm:gap-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary group-hover:border-primary/50 group-hover:scale-105 transition-all duration-300">
          <Icon className="w-6 h-6" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
            <h3 className="text-lg font-bold text-white leading-tight">
              {degree}
            </h3>
            <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary tabular-nums">
              {duration}
            </span>
          </div>
          <p className="text-sm text-primary/90 font-medium mb-2">{college}</p>
          {description && (
            <p className="text-sm text-slate-400 leading-relaxed mb-3">
              {description}
            </p>
          )}
          {certification && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-slate-300">
              <HiOutlineBookOpen className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
              <span>
                {certification.label}
                {certification.issuer && (
                  <span className="text-slate-500"> · {certification.issuer}</span>
                )}
              </span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
