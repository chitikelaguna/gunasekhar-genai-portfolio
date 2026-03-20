import { motion, useScroll, useSpring } from 'framer-motion'

/** Top-of-page scroll progress — cyan → violet gradient */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[200] h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-cyan-400 shadow-[0_0_12px_rgba(0,217,255,0.5)]"
      style={{ scaleX }}
      aria-hidden
    />
  )
}
