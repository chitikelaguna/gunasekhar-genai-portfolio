import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineMagnifyingGlass,
  HiOutlineEnvelope,
  HiOutlineClock,
  HiOutlineLightBulb,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCpuChip,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineArrowLeft,
} from 'react-icons/hi2'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionReveal from '../../components/ui/SectionReveal'

const ARCHITECTURE_IMAGE = '/assets/crm-ai-agent.png'

const whatItDoesCards = [
  {
    id: 'search',
    icon: HiOutlineMagnifyingGlass,
    title: 'Smart CRM Search',
    description: 'Ask questions in plain language and get answers from your CRM data.',
  },
  {
    id: 'email',
    icon: HiOutlineEnvelope,
    title: 'AI Email Assistant',
    description: 'Generates and sends follow-up emails so you stay on top of leads.',
  },
  {
    id: 'followup',
    icon: HiOutlineClock,
    title: 'Follow-up Tracking',
    description: 'Surfaces leads that need attention so nothing falls through the cracks.',
  },
  {
    id: 'insights',
    icon: HiOutlineLightBulb,
    title: 'Lead Insights',
    description: 'Summarizes customer activity so you can act with context.',
  },
]

const howItWorksSteps = [
  { icon: HiOutlineChatBubbleLeftRight, label: 'User sends query' },
  { icon: HiOutlineCpuChip, label: 'AI understands intent' },
  { icon: HiOutlineArrowRight, label: 'System fetches data / performs action' },
  { icon: HiOutlineCheckCircle, label: 'AI responds with result' },
]

const keyFeatures = [
  'Natural language CRM operations',
  'Email automation via SMTP',
  'Multi-step reasoning (LangGraph)',
  'Memory-based conversations',
  'Works across 15+ data tables',
]

const techStack = [
  'FastAPI',
  'LangGraph',
  'OpenAI GPT-4',
  'Supabase',
  'PostgreSQL',
  'pgvector',
]

const impactMetrics = [
  { value: '15+', label: 'CRM tables automated' },
  { value: '40+', label: 'tools integrated' },
  { value: 'Real-time', label: 'AI responses' },
]

export default function CrmAgent() {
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
            Edify SalesBot — CRM AI Assistant
          </h1>
          <p className="text-xl text-primary font-medium">
            Talk to your CRM like you talk to a human.
          </p>
        </motion.header>

        {/* Section 1: Overview */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            Overview
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
            Edify SalesBot is an AI assistant that works inside your CRM. Instead of clicking
            through menus, you ask in plain language. For example: “Show me my leads,” “Send a
            follow-up email,” or “Which leads need follow-up?” — and the assistant finds the data,
            runs the action, and answers you in seconds.
          </p>
        </SectionReveal>

        {/* Section 2: What it does — 4 cards */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            What it does
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {whatItDoesCards.map((card, i) => {
              const Icon = card.icon
              return (
              <motion.article
                key={card.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-6 hover:border-primary/30 hover:shadow-[0_0_28px_rgba(0,217,255,0.12)] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" aria-hidden />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
              </motion.article>
            )
            })}
          </div>
        </SectionReveal>

        {/* Section 3: Architecture */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            System Architecture
          </h2>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
            <img
              src={ARCHITECTURE_IMAGE}
              alt="Edify SalesBot system architecture: API client, FastAPI, LangGraph, OpenAI GPT-4, services, Supabase"
              className="w-full h-auto object-contain"
            />
          </div>
          <p className="mt-4 text-slate-400 text-sm max-w-xl">
            High-level flow: <strong className="text-slate-300">User</strong> →{' '}
            <strong className="text-slate-300">API</strong> →{' '}
            <strong className="text-slate-300">AI</strong> →{' '}
            <strong className="text-slate-300">Database</strong> →{' '}
            <strong className="text-slate-300">Response</strong>.
          </p>
        </SectionReveal>

        {/* Section 4: How it works */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            How it works
          </h2>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {howItWorksSteps.map((step, i) => {
              const StepIcon = step.icon
              return (
              <div key={i} className="flex items-center gap-2 sm:gap-4">
                <motion.div
                  className="flex flex-col items-center gap-2 min-w-[80px] sm:min-w-[100px]"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <StepIcon className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-400 text-center font-medium">
                    {step.label}
                  </span>
                </motion.div>
                {i < howItWorksSteps.length - 1 && (
                  <HiOutlineArrowRight className="w-5 h-5 text-primary/60 shrink-0 hidden sm:block" aria-hidden />
                )}
              </div>
            )
            })}
          </div>
        </SectionReveal>

        {/* Section 5: Key features */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-6">
            Key features
          </h2>
          <ul className="space-y-3">
            {keyFeatures.map((feature, i) => (
              <motion.li
                key={i}
                className="flex gap-3 text-slate-400"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <HiOutlineCheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <span>{feature}</span>
              </motion.li>
            ))}
          </ul>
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
          <div className="grid gap-4 sm:grid-cols-3">
            {impactMetrics.map((m, i) => (
              <motion.div
                key={m.label}
                className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-5 text-center"
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-2xl font-bold text-primary font-mono">{m.value}</p>
                <p className="text-sm text-slate-400 mt-1">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </main>
      <Footer />
    </div>
  )
}
