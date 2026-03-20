import { motion } from 'framer-motion'
import { sectionReveal, staggerContainer, staggerContainerFast } from '../../utils/animations'

/** Section-level fade + slide; use for wrappers */
export default function SectionReveal({
  children,
  className = '',
  as: Component = 'div',
  variants = sectionReveal,
  stagger = false,
  staggerFast = false,
  ...props
}) {
  const v = stagger ? staggerContainer : staggerFast ? staggerContainerFast : variants
  return (
    <motion.div
      as={Component}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={v}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
