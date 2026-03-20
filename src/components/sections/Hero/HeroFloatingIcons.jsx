import { motion } from 'framer-motion'
import { SiOpenai, SiFastapi, SiLangchain } from 'react-icons/si'

const items = [
  { Icon: SiOpenai, pos: 'top-[18%] right-[8%] sm:right-[12%] text-white/80', delay: 0 },
  { Icon: SiFastapi, pos: 'top-[38%] right-[4%] sm:right-[8%] text-emerald-400/90', delay: 0.4 },
  { Icon: SiLangchain, pos: 'bottom-[28%] right-[10%] sm:right-[14%] text-violet-400/90', delay: 0.8 },
]

export default function HeroFloatingIcons() {
  return (
    <div className="absolute inset-0 z-[15] pointer-events-none hidden sm:block" aria-hidden>
      {items.map(({ Icon, pos, delay }) => (
        <motion.div
          key={pos}
          className={`absolute ${pos}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.35, 0.55, 0.35],
            y: [0, -10, 0],
            rotate: [0, 3, 0],
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay },
            y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay },
            rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay },
          }}
        >
          <div className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur-md p-3 shadow-[0_0_24px_rgba(0,217,255,0.12)]">
            <Icon className="w-8 h-8 sm:w-9 sm:h-9" />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
