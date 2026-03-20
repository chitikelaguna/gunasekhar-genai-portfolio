import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineDocumentArrowUp,
  HiOutlineCpuChip,
  HiOutlineCube,
  HiOutlineQuestionMarkCircle,
  HiOutlineClipboardDocumentList,
  HiOutlinePencilSquare,
  HiOutlineChartBarSquare,
  HiOutlineDocumentText,
  HiOutlineSparkles,
  HiOutlineBolt,
  HiOutlineBookOpen,
  HiOutlineLockClosed,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
  HiOutlineCheckCircle,
} from 'react-icons/hi2'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionReveal from '../../components/ui/SectionReveal'

const ARCHITECTURE_IMAGE = '/assets/rag-assessment.png'

const howItWorksSteps = [
  { icon: HiOutlineDocumentArrowUp, label: 'Upload PDF' },
  { icon: HiOutlineCpuChip, label: 'AI extracts content' },
  { icon: HiOutlineCube, label: 'Creates embeddings' },
  { icon: HiOutlineQuestionMarkCircle, label: 'Generates questions' },
  { icon: HiOutlinePencilSquare, label: 'User takes test' },
  { icon: HiOutlineSparkles, label: 'AI evaluates answers' },
]

const coreFeatureCards = [
  {
    id: 'pdf-to-assessment',
    icon: HiOutlineDocumentText,
    title: 'PDF to Assessment',
    description: 'Upload a PDF and the system automatically generates a test from its content.',
  },
  {
    id: 'rag-questions',
    icon: HiOutlineSparkles,
    title: 'RAG-Based Question Generation',
    description: 'Context-aware questions using embeddings so tests match the material.',
  },
  {
    id: 'scoring',
    icon: HiOutlineBolt,
    title: 'Instant Scoring',
    description: 'Automatic MCQ evaluation with immediate results.',
  },
  {
    id: 'feedback',
    icon: HiOutlineChartBarSquare,
    title: 'Personalized Feedback',
    description: 'AI-generated feedback based on how you performed.',
  },
  {
    id: 'courses',
    icon: HiOutlineBookOpen,
    title: 'Course-Based System',
    description: 'Organizes tests into courses for structured learning.',
  },
  {
    id: 'auth',
    icon: HiOutlineLockClosed,
    title: 'Secure Authentication',
    description: 'JWT-based user system so only authorized users access assessments.',
  },
]

const pipelineSteps = [
  { icon: HiOutlineDocumentText, label: 'PDF' },
  { icon: HiOutlineCube, label: 'Embeddings' },
  { icon: HiOutlineQuestionMarkCircle, label: 'Questions' },
  { icon: HiOutlineClipboardDocumentList, label: 'Assessment' },
  { icon: HiOutlinePencilSquare, label: 'Attempt' },
  { icon: HiOutlineChartBarSquare, label: 'Results' },
]

const techStack = [
  'FastAPI',
  'OpenAI GPT-4o',
  'Supabase',
  'PostgreSQL',
  'pgvector',
  'RAG',
  'JWT',
]

const impactHighlights = [
  'Fully automated assessment system',
  'No manual question creation needed',
  'Scalable for multiple courses',
  'AI-generated feedback',
]

export default function RagAssessment() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors"
          >
            <HiOutlineArrowLeft className="w-4 h-4" aria-hidden />
            Back to Projects
          </Link>
        </motion.div>

        {/* Title & tagline */}
        <motion.header
          className="mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            AI Skill Assessment Platform (RAG-Based)
          </h1>
          <p className="text-xl text-primary font-medium">
            Turn any PDF into a smart AI-powered test automatically.
          </p>
        </motion.header>

        {/* Section 1: Overview */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            Overview
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-6">
            This system converts learning materials (PDFs) into AI-generated assessments. Upload
            content once, and the platform builds and scores tests for you.
          </p>
          <ul className="space-y-3">
            {[
              'Upload PDFs',
              'Get automatically generated questions',
              'Take tests',
              'Get instant scores and feedback',
            ].map((item, i) => (
              <motion.li
                key={i}
                className="flex gap-3 text-slate-400"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <HiOutlineCheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </SectionReveal>

        {/* Section 2: How it works */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            How it works
          </h2>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {howItWorksSteps.map((step, i) => {
              const StepIcon = step.icon
              return (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <motion.div
                    className="flex flex-col items-center gap-2 min-w-[72px] sm:min-w-[88px]"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                      <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden />
                    </div>
                    <span className="text-[11px] sm:text-xs text-slate-400 text-center font-medium leading-tight">
                      {step.label}
                    </span>
                  </motion.div>
                  {i < howItWorksSteps.length - 1 && (
                    <HiOutlineArrowRight
                      className="w-4 h-4 sm:w-5 sm:h-5 text-primary/60 shrink-0 hidden sm:block"
                      aria-hidden
                    />
                  )}
                </div>
              )
            })}
          </div>
        </SectionReveal>

        {/* Section 3: Core features */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            Core features
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreFeatureCards.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.article
                  key={card.id}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-6 hover:border-primary/30 hover:shadow-[0_0_28px_rgba(0,217,255,0.12)] transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: i * 0.06, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" aria-hidden />
                  </div>
                  <h3 className="font-semibold text-white text-base mb-2">{card.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
                </motion.article>
              )
            })}
          </div>
        </SectionReveal>

        {/* Section 4: Architecture */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            System Architecture
          </h2>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
            <img
              src={ARCHITECTURE_IMAGE}
              alt="RAG Skill Assessment system architecture: frontend, PDF processing, FastAPI backend, Supabase, OpenAI"
              className="w-full h-auto object-contain"
            />
          </div>
          <p className="mt-4 text-slate-400 text-sm max-w-xl">
            High-level flow: <strong className="text-slate-300">Frontend</strong> →{' '}
            <strong className="text-slate-300">API</strong> →{' '}
            <strong className="text-slate-300">AI (GPT + Embeddings)</strong> →{' '}
            <strong className="text-slate-300">Database</strong> →{' '}
            <strong className="text-slate-300">Results</strong>.
          </p>
        </SectionReveal>

        {/* Section 5: Data pipeline */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            Data pipeline
          </h2>
          <div className="relative">
            <div className="flex flex-wrap items-stretch justify-center gap-2 sm:gap-4">
              {pipelineSteps.map((step, i) => {
                const StepIcon = step.icon
                return (
                  <div key={i} className="flex items-center gap-2 sm:gap-4">
                    <motion.div
                      className="flex flex-col items-center gap-2 rounded-xl border border-primary/25 bg-gradient-to-b from-primary/15 to-primary/5 px-4 py-4 min-w-[80px] sm:min-w-[100px] hover:border-primary/50 hover:shadow-[0_0_24px_rgba(0,217,255,0.15)] transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                        <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden />
                      </div>
                      <span className="text-xs font-medium text-slate-300 text-center">
                        {step.label}
                      </span>
                    </motion.div>
                    {i < pipelineSteps.length - 1 && (
                      <HiOutlineArrowRight
                        className="w-5 h-5 text-primary/70 shrink-0 hidden sm:block self-center"
                        aria-hidden
                      />
                    )}
                  </div>
                )
              })}
            </div>
            <p className="mt-6 text-center text-slate-500 text-sm">
              PDF → Embeddings → Questions → Assessment → Attempt → Results
            </p>
          </div>
        </SectionReveal>

        {/* Section 6: Tech stack */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-6">
            Tech stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </SectionReveal>

        {/* Section 7: Impact */}
        <SectionReveal className="mb-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-6">
            Impact
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {impactHighlights.map((item, i) => (
              <motion.div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 to-transparent p-4"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <HiOutlineCheckCircle className="w-5 h-5 text-primary shrink-0" aria-hidden />
                <span className="text-slate-300 font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </main>
      <Footer />
    </div>
  )
}
