import { motion } from 'framer-motion'
import { projects } from '../../../data/projects'
import ProjectCard from '../../ProjectCard'
import SectionReveal from '../../ui/SectionReveal'
import AnimatedSection from '../../ui/AnimatedSection'

export default function Projects({ onViewArchitecture }) {
  return (
    <AnimatedSection id="projects" className="scroll-mt-24 py-20">
      <SectionReveal className="mb-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2">
          Projects
        </h2>
        <p className="text-slate-400 text-lg max-w-xl">
          Production LLM systems — RAG, agents, and document intelligence.
        </p>
      </SectionReveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onViewArchitecture={onViewArchitecture}
          />
        ))}
      </div>
    </AnimatedSection>
  )
}
