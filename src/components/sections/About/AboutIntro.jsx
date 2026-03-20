import { motion } from 'framer-motion'

const introStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const introItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function AboutIntro({ lines }) {
  return (
    <motion.div
      className="mb-14 max-w-xl space-y-2"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={introStagger}
    >
      {lines.map((line, i) => (
        <motion.p
          key={`${line}-${i}`}
          variants={introItem}
          className="text-slate-400 text-base sm:text-lg leading-relaxed"
        >
          {line}
        </motion.p>
      ))}
    </motion.div>
  )
}
