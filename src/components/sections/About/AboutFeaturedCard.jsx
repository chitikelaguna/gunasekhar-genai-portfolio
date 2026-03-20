import { motion } from 'framer-motion'
import { HiOutlineSparkles } from 'react-icons/hi2'
import AnimatedCounter from '../../ui/AnimatedCounter'

export default function AboutFeaturedCard({ featured }) {
  return (
    <motion.div
      className="mb-16 lg:mb-20"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55 }}
    >
      <motion.div
        whileHover={{ scale: 1.005 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="relative rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/[0.08] via-white/[0.03] to-violet-500/[0.06] p-1 shadow-[0_0_60px_rgba(0,217,255,0.12)] overflow-hidden group border-glow-flow"
      >
        <div
          className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-violet-500 opacity-80"
          style={{
            backgroundSize: '200% 100%',
            animation: 'gradient-flow 3s linear infinite',
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 rounded-[1.35rem] opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,217,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.5) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          aria-hidden
        />
        <div
          className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/20 blur-[80px] pointer-events-none group-hover:bg-primary/25 transition-colors duration-500"
          aria-hidden
        />
        <div className="relative rounded-[1.35rem] border border-white/10 bg-[#0B0F17]/90 backdrop-blur-xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
              <HiOutlineSparkles className="w-3.5 h-3.5" />
              Featured build
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            {featured.title}
          </h3>
          <p className="text-primary/90 font-medium text-sm sm:text-base mb-8">
            {featured.subtitle}
          </p>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <ul className="space-y-3">
              {featured.bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 text-slate-300 text-sm sm:text-base leading-relaxed"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary animate-pulse-glow"
                    aria-hidden
                  />
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 content-start">
              {featured.metrics.map((m) => {
                const numericMatch = String(m.value).match(/^(\d+)\+?$/)
                return (
                  <motion.div
                    key={m.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 min-w-[140px] hover:border-primary/30 hover:shadow-[0_0_24px_rgba(0,217,255,0.2)] transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    <p className="text-lg font-mono font-bold text-primary tabular-nums">
                      {numericMatch ? (
                        <AnimatedCounter value={parseInt(numericMatch[1], 10)} suffix="+" />
                      ) : (
                        m.value
                      )}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 mt-1">
                      {m.label}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
          <motion.a
            href="#projects"
            className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-primary hover:text-primary/90 transition-colors"
            whileHover={{ x: 4 }}
          >
            View full project →
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  )
}
