import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineDocumentArrowUp,
  HiOutlineCpuChip,
  HiOutlineQuestionMarkCircle,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheckCircle,
  HiOutlineChartBarSquare,
  HiOutlineDocumentText,
  HiOutlineSparkles,
  HiOutlineMicrophone,
  HiOutlineBolt,
  HiOutlineCodeBracketSquare,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
  HiOutlineWrenchScrewdriver,
  HiOutlineUserGroup,
  HiOutlineFlag,
  HiOutlineCommandLine,
} from 'react-icons/hi2'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionReveal from '../../components/ui/SectionReveal'

const ARCHITECTURE_IMAGE = '/assets/mock-interview.png'

const howItWorksSteps = [
  { icon: HiOutlineDocumentArrowUp, label: 'Upload Resume' },
  { icon: HiOutlineCpuChip, label: 'AI analyzes skills' },
  { icon: HiOutlineQuestionMarkCircle, label: 'Questions are generated' },
  { icon: HiOutlineChatBubbleLeftRight, label: 'User answers' },
  { icon: HiOutlineSparkles, label: 'AI evaluates' },
  { icon: HiOutlineChartBarSquare, label: 'Dashboard shows results' },
]

const coreFeatureCards = [
  {
    id: 'resume',
    icon: HiOutlineDocumentText,
    title: 'Resume Analysis',
    description: 'Extracts skills, experience, and projects from your resume automatically.',
  },
  {
    id: 'questions',
    icon: HiOutlineSparkles,
    title: 'AI Question Generation',
    description: 'Personalized questions using GPT based on your profile and target role.',
  },
  {
    id: 'voice',
    icon: HiOutlineMicrophone,
    title: 'Voice Interaction',
    description: 'Speech-to-text and text-to-speech so you can practice out loud like a real interview.',
  },
  {
    id: 'feedback',
    icon: HiOutlineBolt,
    title: 'Real-Time Feedback',
    description: 'Score and suggestions after each answer so you can improve on the spot.',
  },
  {
    id: 'coding',
    icon: HiOutlineCodeBracketSquare,
    title: 'Coding Evaluation',
    description: 'Runs and evaluates your code with instant results and hints.',
  },
  {
    id: 'dashboard',
    icon: HiOutlineChartBarSquare,
    title: 'Performance Dashboard',
    description: 'Analytics, skill gaps, STAR breakdown, and progress over time.',
  },
]

const interviewTypes = [
  {
    id: 'technical',
    icon: HiOutlineWrenchScrewdriver,
    title: 'Technical Interview',
    description: 'Role-based technical questions (e.g. React, Python) with dynamic difficulty.',
  },
  {
    id: 'coding',
    icon: HiOutlineCommandLine,
    title: 'Coding Interview',
    description: 'Algorithm and problem-solving questions aligned with your resume projects.',
  },
  {
    id: 'hr',
    icon: HiOutlineUserGroup,
    title: 'HR Interview',
    description: 'Behavioral and situational questions to practice soft skills.',
  },
  {
    id: 'star',
    icon: HiOutlineFlag,
    title: 'STAR Interview',
    description: 'Structured answers using Situation, Task, Action, and Result.',
  },
]

const techStack = [
  'FastAPI',
  'OpenAI',
  'LangChain',
  'Supabase',
  'PostgreSQL',
  'Whisper',
  'Piston API',
]

const impactHighlights = [
  'Real-time AI evaluation',
  'Voice-based interviews',
  'Multi-interview formats',
  'Resume-based personalization',
]

export default function MockInterview() {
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
            Skill Capital AI MockMate
          </h1>
          <p className="text-xl text-primary font-medium">
            AI-powered platform to practice interviews like real companies.
          </p>
        </motion.header>

        {/* Section 1: Overview */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            Overview
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-6">
            This system helps users prepare for job interviews using AI. No more guessing what to
            expect — you get a tailored practice run that feels like the real thing.
          </p>
          <ul className="space-y-3">
            {[
              'Upload your resume',
              'Get personalized questions',
              'Answer using voice or text',
              'Get instant feedback and scores',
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
              alt="Skill Capital AI MockMate system architecture: resume upload, AI parsing, interview modules, evaluation loop, results dashboard"
              className="w-full h-auto object-contain"
            />
          </div>
          <p className="mt-4 text-slate-400 text-sm max-w-xl">
            High-level flow: <strong className="text-slate-300">Frontend</strong> →{' '}
            <strong className="text-slate-300">Backend API</strong> →{' '}
            <strong className="text-slate-300">AI Models</strong> →{' '}
            <strong className="text-slate-300">Database</strong> →{' '}
            <strong className="text-slate-300">Response</strong>.
          </p>
        </SectionReveal>

        {/* Section 5: Interview types */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            Interview types
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {interviewTypes.map((type, i) => {
              const Icon = type.icon
              return (
                <motion.article
                  key={type.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 hover:border-primary/25 transition-all duration-300"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="w-5 h-5" aria-hidden />
                    </div>
                    <h3 className="font-semibold text-white">{type.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed pl-[52px]">{type.description}</p>
                </motion.article>
              )
            })}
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
