import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { TechIcon } from '../utils/techIcons'

const TILT_MAX = 8

export default function ProjectCard({ project, index = 0, onViewArchitecture }) {
  const navigate = useNavigate()
  const hasDetailPage = project.detailSlug != null
  const cardRef = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 300, damping: 25 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [TILT_MAX, -TILT_MAX]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-TILT_MAX, TILT_MAX]), spring)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const w = rect.width
    const h = rect.height
    const cx = rect.left + w / 2
    const cy = rect.top + h / 2
    const dx = (e.clientX - cx) / w
    const dy = (e.clientY - cy) / h
    x.set(dx)
    y.set(dy)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const handleClick = () => {
    if (hasDetailPage) {
      navigate(`/projects/${project.detailSlug}`)
    } else {
      onViewArchitecture?.(project)
    }
  }

  return (
    <motion.article
      ref={cardRef}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden"
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
    >
      <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-primary/40 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:shadow-[0_0_32px_rgba(0,217,255,0.2)]" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* AI module preview — gradient zoom on hover */}
      <div className="relative h-20 w-full overflow-hidden border-b border-white/10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-cyan-500/35 via-violet-600/30 to-primary/25"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 4s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 p-6">
        <h3 className="font-bold text-lg text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-slate-400 mb-4 line-clamp-2">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-slate-800/60 text-slate-300 border border-slate-700/50 group-hover:border-primary/30 group-hover:animate-pulse-glow transition-all duration-300"
            >
              <TechIcon tag={tag} className="w-3.5 h-3.5 text-primary shrink-0" />
              {tag}
            </span>
          ))}
        </div>

        <motion.button
          type="button"
          onClick={handleClick}
          className="group/btn relative overflow-hidden inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/90 transition-colors rounded-lg px-1 -mx-1 py-1"
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          <span className="absolute inset-0 rounded-lg bg-primary/10 scale-0 group-active/btn:scale-100 opacity-0 group-active/btn:opacity-100 transition-all duration-300" />
          <span className="relative">View Project Details</span>
          <span
            aria-hidden
            className="relative inline-block transition-transform duration-200 group-hover/btn:translate-x-1"
          >
            →
          </span>
        </motion.button>
      </div>
    </motion.article>
  )
}
