import { motion } from 'framer-motion'
import { SKILL_LAYERS } from '../../../data/skillLayers'
import SkillLayerCard from '../../ui/SkillLayerCard'
import SkillsFlowDiagram from '../../ui/SkillsFlowDiagram'
import AnimatedSection from '../../ui/AnimatedSection'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function TechnicalSkills() {
  return (
    <AnimatedSection
      id="skills"
      className="scroll-mt-24 py-20 lg:py-24 border-t border-white/5"
      ariaLabelledBy="technical-skills-heading"
    >
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2
          id="technical-skills-heading"
          className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2"
        >
          Technical Skills
        </h2>
        <p className="text-slate-400 text-lg max-w-xl">
          Full GenAI system architecture — LLM, Backend, Data, LLMOps, Security, Tools.
        </p>
      </motion.div>

      <SkillsFlowDiagram />

      {/* 2×3 grid: 6 layers */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {SKILL_LAYERS.map((layer, index) => (
          <SkillLayerCard
            key={layer.id}
            layer={layer}
            index={index}
            variants={cardVariants}
          />
        ))}
      </motion.div>
    </AnimatedSection>
  )
}
