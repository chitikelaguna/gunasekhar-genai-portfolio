import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const MAGNETIC_STRENGTH = 0.22

/** Wrapper that adds subtle magnetic pull toward cursor on hover */
export default function MagneticButton({ children, className = '', as: Component = 'a', ...props }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * MAGNETIC_STRENGTH
    const dy = (e.clientY - cy) * MAGNETIC_STRENGTH
    setPosition({ x: dx, y: dy })
  }

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 })

  const Comp = Component === 'a' ? motion.a : motion.button

  return (
    <Comp
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      {...props}
    >
      {children}
    </Comp>
  )
}
