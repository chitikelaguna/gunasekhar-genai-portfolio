import { motion } from 'framer-motion'
import { education } from '../../../data/education'
import EducationCard from '../../ui/EducationCard'
import AnimatedSection from '../../ui/AnimatedSection'

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Education() {
  return (
    <AnimatedSection
      id="education"
      className="scroll-mt-24 py-20 border-t border-white/5"
      ariaLabelledBy="education-heading"
    >
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2
          id="education-heading"
          className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2"
        >
          Education
        </h2>
        <p className="text-slate-400 text-lg max-w-xl">
          Engineering background with self-directed focus on AI and backend development.
        </p>
      </motion.div>

      <motion.div
        className="relative pl-8 sm:pl-10 border-l-2 border-primary/25 space-y-8"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {education.map((item, i) => (
          <motion.div
            key={item.id}
            className="relative"
            variants={cardVariants}
          >
            <motion.div
              className="absolute -left-[2.15rem] sm:-left-[2.35rem] top-6 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(0,217,255,0.5)] ring-4 ring-[#0B0F17]"
              aria-hidden
              animate={{ boxShadow: ['0 0 20px rgba(0,217,255,0.4)', '0 0 28px rgba(0,217,255,0.7)', '0 0 20px rgba(0,217,255,0.4)'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <EducationCard
              degree={item.degree}
              college={item.college}
              duration={item.duration}
              description={item.description}
              certification={item.certification}
              icon={i === 0 ? 'cap' : 'book'}
            />
          </motion.div>
        ))}
      </motion.div>
    </AnimatedSection>
  )
}
