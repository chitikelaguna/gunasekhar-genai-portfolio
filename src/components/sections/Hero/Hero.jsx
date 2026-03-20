import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { site } from '../../../data/site'
import ParticleBackground from '../../ui/ParticleBackground'
import AnimatedCounter from '../../ui/AnimatedCounter'
import TypingRotate from '../../ui/TypingRotate'
import HeroTaglineTypewriter from './HeroTaglineTypewriter'
import HeroFloatingIcons from './HeroFloatingIcons'
import MagneticButton from '../../ui/MagneticButton'
import { springSm } from '../../../utils/animations'

const HERO_IMG = '/assets/gunaai.png'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-4.5rem)] flex flex-col justify-start overflow-hidden bg-[#0B0F17]"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY, scale: bgScale }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={HERO_IMG}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.9]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/15"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/88 from-0% via-transparent via-[40%] to-transparent"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
            aria-hidden
          />
        </motion.div>
      </motion.div>

      {/* Neural network particles — full hero, connecting lines */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none opacity-[0.35]">
        <ParticleBackground />
      </div>

      <div
        className="absolute left-1/4 top-1/2 z-[1] h-[45%] w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px] pointer-events-none"
        aria-hidden
      />

      <HeroFloatingIcons />

      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col justify-center px-4 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-4.5rem)]">
        <motion.div
          className="max-w-xl lg:max-w-[520px] text-left"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={item}
            className="text-primary font-mono text-xs sm:text-sm uppercase tracking-[0.2em] mb-2 text-white/95"
          >
            {site.role}
          </motion.p>
          <motion.h1
            variants={item}
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-3 text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)]"
          >
            {site.name}
          </motion.h1>
          <motion.div variants={item} className="mb-8">
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] text-glow-neon min-h-[2.5rem] sm:min-h-[3rem]">
              <HeroTaglineTypewriter />
            </p>
            <p className="text-sm sm:text-base font-mono text-slate-400 mt-2 tracking-wide">
              <span className="text-slate-500">Focus: </span>
              <TypingRotate className="text-primary" />
            </p>
          </motion.div>
          <motion.p
            variants={item}
            className="text-slate-300 text-base sm:text-lg mb-8 max-w-md leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)]"
          >
            {site.tagline}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
            {site.metrics.map((m) => (
              <motion.div
                key={m.label}
                className="flex items-baseline gap-1.5 rounded-full border border-primary/30 bg-black/50 px-4 py-2.5 backdrop-blur-md shadow-[0_0_24px_rgba(0,217,255,0.12)]"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 32px rgba(0, 217, 255, 0.25)',
                }}
                transition={springSm}
              >
                <AnimatedCounter value={m.value} suffix={m.suffix} />
                <span className="text-[10px] sm:text-xs text-slate-400 ml-1 uppercase tracking-wider max-w-[100px] sm:max-w-none leading-tight">
                  {m.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-3 sm:gap-4">
            <MagneticButton
              href="#projects"
              className="btn-sweep inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-primary text-[#0B0F17] font-semibold text-sm sm:text-base shadow-[0_0_28px_rgba(0,217,255,0.4)]"
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 40px rgba(0, 217, 255, 0.55)',
              }}
              whileTap={{ scale: 0.98 }}
              transition={springSm}
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              href={site.resumeUrl}
              download={site.resumeDownloadName}
              className="btn-sweep inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl border-2 border-primary/60 text-primary font-semibold bg-white/[0.04] backdrop-blur-sm text-sm sm:text-base hover:bg-primary/15 hover:border-primary transition-colors shadow-[0_0_20px_rgba(0,217,255,0.12)]"
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 28px rgba(0, 217, 255, 0.2)',
              }}
              whileTap={{ scale: 0.98 }}
              transition={springSm}
            >
              Download Resume
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
