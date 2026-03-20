import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/** Optional cursor-following glow — desktop only, subtle. Disabled on touch. */
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isTouch = 'ontouchstart' in window
    if (isTouch) return

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [visible])

  if (!visible) return null

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 mix-blend-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      aria-hidden
    >
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-primary/20 blur-[80px] -translate-x-1/2 -translate-y-1/2"
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 25 }}
        style={{ left: 0, top: 0 }}
      />
    </motion.div>
  )
}
