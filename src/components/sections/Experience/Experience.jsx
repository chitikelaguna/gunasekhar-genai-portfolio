import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { experience } from '../../../data/experience'
import ExperienceCard from '../../ui/ExperienceCard'
import AnimatedSection from '../../ui/AnimatedSection'

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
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

export default function Experience() {
  const [expandedId, setExpandedId] = useState(experience[0]?.id ?? null)
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  })
  const lineProgress = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1, 1])

  return (
    <AnimatedSection
      ref={sectionRef}
      id="experience"
      className="scroll-mt-24 py-20 lg:py-24 border-t border-white/5"
      ariaLabelledBy="experience-heading"
    >
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2
          id="experience-heading"
          className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2"
        >
          Experience
        </h2>
        <p className="text-slate-400 text-lg max-w-xl">
          Building and shipping production-grade GenAI systems.
        </p>
      </motion.div>

      <motion.div
        className="relative pl-8 sm:pl-10 border-l-2 border-white/10 space-y-8"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Scroll-driven timeline progress line — grows as section enters view */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary origin-top"
          style={{ scaleY: lineProgress }}
          aria-hidden
        />
        {experience.map((job) => (
          <motion.div key={job.id} className="relative" variants={cardVariants}>
            <motion.div
              className="absolute -left-[2.15rem] sm:-left-[2.35rem] top-6 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(0,217,255,0.5)] ring-4 ring-[#0B0F17]"
              aria-hidden
              animate={{ boxShadow: ['0 0 20px rgba(0,217,255,0.4)', '0 0 28px rgba(0,217,255,0.7)', '0 0 20px rgba(0,217,255,0.4)'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <ExperienceCard
              company={job.company}
              role={job.role}
              type={job.type}
              period={job.period}
              location={job.location}
              summary={job.summary}
              contributions={job.contributions}
              contributionIcons={job.contributionIcons}
              projects={job.projects}
              isExpanded={expandedId === job.id}
              onToggle={() => setExpandedId((prev) => (prev === job.id ? null : job.id))}
            />
          </motion.div>
        ))}
      </motion.div>
    </AnimatedSection>
  )
}
