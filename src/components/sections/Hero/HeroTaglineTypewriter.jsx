import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINE = 'Building production GenAI systems...'
const SPEED_MS = 42

export default function HeroTaglineTypewriter() {
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i += 1
      setText(LINE.slice(0, i))
      if (i >= LINE.length) {
        clearInterval(id)
        setDone(true)
      }
    }, SPEED_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="text-gradient-animated inline-block">
      {text}
      {!done && (
        <motion.span
          className="inline-block w-0.5 h-[1em] bg-primary ml-0.5 align-middle"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.55, repeat: Infinity }}
          aria-hidden
        />
      )}
    </span>
  )
}
