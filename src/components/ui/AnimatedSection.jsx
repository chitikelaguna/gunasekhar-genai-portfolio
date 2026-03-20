import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const sectionVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

const AnimatedSection = forwardRef(function AnimatedSection(
  { id, className, children, ariaLabelledBy = undefined, ...props },
  ref
) {
  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      aria-labelledby={ariaLabelledBy}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      {...props}
    >
      {children}
    </motion.section>
  )
})

export default AnimatedSection
