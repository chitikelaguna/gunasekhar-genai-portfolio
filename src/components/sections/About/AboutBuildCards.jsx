import { motion } from 'framer-motion'
import {
  HiOutlineVideoCamera,
  HiOutlineAcademicCap,
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineSparkles,
} from 'react-icons/hi2'

const ABOUT_VISUAL_IMAGE = '/assets/brainai.png'

const iconMap = {
  interview: HiOutlineVideoCamera,
  assessment: HiOutlineAcademicCap,
  rag: HiOutlineChatBubbleBottomCenterText,
}

const cardStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const cardItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function AboutBuildCards({ items }) {
  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-stretch mb-16 lg:mb-20">
      <div>
        <motion.h3
          className="text-sm font-semibold text-white mb-6"
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          What I build
        </motion.h3>
        <motion.div
          className="grid gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardStagger}
        >
          {items.map((item) => {
            const Icon = iconMap[item.icon] || HiOutlineSparkles
            return (
              <motion.article
                key={item.id}
                variants={cardItem}
                whileHover={{ y: -6, scale: 1.02, transition: { type: 'spring', stiffness: 350, damping: 22 } }}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 overflow-hidden transition-shadow duration-300 hover:border-primary/35 hover:shadow-[0_0_32px_rgba(0,217,255,0.18)] animate-float"
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  aria-hidden
                />
                <div className="relative flex gap-4 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary group-hover:scale-105 group-hover:border-primary/50 transition-all duration-300">
                    <Icon className="w-6 h-6" aria-hidden />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400 leading-snug">{item.blurb}</p>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>

      <motion.div
        className="flex flex-col min-h-0"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3 className="text-sm font-semibold text-white mb-4">AI at the core</h3>
        <p className="text-xs text-slate-500 mb-3 max-w-md">
          Intelligence layer - LLMs, RAG, and agentic workflows.
        </p>
        <motion.div
          className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/10 to-cyan-400/10 shadow-[0_0_50px_rgba(0,217,255,0.08)]"
          initial={{ opacity: 0.95 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
            <div
              className="absolute inset-0 z-10 rounded-2xl bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none"
              aria-hidden
            />
            <div
              className="relative z-0 w-full overflow-hidden rounded-2xl"
              style={{
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
              }}
            >
              <img
                src={ABOUT_VISUAL_IMAGE}
                alt="AI intelligence layer: neural core with data flows, APIs, and connected systems"
                className="w-full h-auto object-contain min-h-[200px] transition-[filter,transform] duration-500 group-hover:brightness-[0.85] group-hover:contrast-[1.15] group-hover:scale-105"
                style={{ filter: 'brightness(0.7) contrast(1.1) saturate(0.8) hue-rotate(12deg)' }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
