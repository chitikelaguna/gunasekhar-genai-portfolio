import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ROTATE_PHRASES = ['LLM Systems', 'RAG Pipelines', 'AI Agents', 'GenAI Platforms']

/** Rotating typing-style phrase for hero subheading */
export default function TypingRotate({ className = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % ROTATE_PHRASES.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={`inline-block min-w-[200px] sm:min-w-[240px] text-left ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {ROTATE_PHRASES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
