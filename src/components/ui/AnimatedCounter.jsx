import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AnimatedCounter({ value, suffix = '', duration = 1.2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = value
    const startTime = performance.now()

    function update(currentTime) {
      const elapsed = (currentTime - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(start + (end - start) * easeOut))
      if (progress < 1) requestAnimationFrame(update)
    }

    requestAnimationFrame(update)
  }, [inView, value, duration])

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span className="font-mono font-bold text-primary tabular-nums">{count}</span>
      <span className="text-primary font-semibold">{suffix}</span>
    </span>
  )
}
