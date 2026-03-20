import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineDocumentArrowUp,
  HiOutlineDocumentText,
  HiOutlineCube,
  HiOutlineCircleStack,
  HiOutlineChatBubbleLeftRight,
  HiOutlineMagnifyingGlass,
  HiOutlineSparkles,
  HiOutlineBolt,
  HiOutlineCheckCircle,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
  HiOutlineServerStack,
  HiOutlineSquare2Stack,
} from 'react-icons/hi2'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import SectionReveal from '../../components/ui/SectionReveal'

const ARCHITECTURE_IMAGE = '/assets/chatbot.png'

const howItWorksSteps = [
  { icon: HiOutlineDocumentArrowUp, label: 'Upload PDF' },
  { icon: HiOutlineDocumentText, label: 'AI extracts text' },
  { icon: HiOutlineCube, label: 'Creates embeddings' },
  { icon: HiOutlineCircleStack, label: 'Stores in database' },
  { icon: HiOutlineChatBubbleLeftRight, label: 'User asks question' },
  { icon: HiOutlineMagnifyingGlass, label: 'AI retrieves content' },
  { icon: HiOutlineSparkles, label: 'Generates answer' },
]

const coreFeatureCards = [
  {
    id: 'pdf-upload',
    icon: HiOutlineDocumentArrowUp,
    title: 'PDF Upload & Processing',
    description: 'Automatically extracts and prepares content from your documents.',
  },
  {
    id: 'rag-retrieval',
    icon: HiOutlineMagnifyingGlass,
    title: 'RAG-Based Retrieval',
    description: 'Finds relevant information using embeddings and vector search.',
  },
  {
    id: 'conversational',
    icon: HiOutlineChatBubbleLeftRight,
    title: 'Conversational Chat',
    description: 'Maintains chat context so follow-up questions make sense.',
  },
  {
    id: 'accurate',
    icon: HiOutlineCheckCircle,
    title: 'Accurate Answers',
    description: 'Uses document-based context instead of guessing or hallucinating.',
  },
  {
    id: 'multi-doc',
    icon: HiOutlineSquare2Stack,
    title: 'Multi-Document Search',
    description: 'Works across multiple PDFs at once for a unified knowledge base.',
  },
  {
    id: 'fast-api',
    icon: HiOutlineServerStack,
    title: 'Fast API Backend',
    description: 'Optimized for performance and scalability in production.',
  },
]

const ragPipelineSteps = [
  { icon: HiOutlineDocumentText, label: 'PDF' },
  { icon: HiOutlineDocumentText, label: 'Chunking' },
  { icon: HiOutlineCube, label: 'Embeddings' },
  { icon: HiOutlineCircleStack, label: 'Vector DB' },
  { icon: HiOutlineMagnifyingGlass, label: 'Retrieval' },
  { icon: HiOutlineSparkles, label: 'LLM' },
  { icon: HiOutlineChatBubbleLeftRight, label: 'Answer' },
]

const techStack = [
  'FastAPI',
  'OpenAI',
  'LangChain',
  'Supabase',
  'PostgreSQL',
  'pgvector',
  'RAG',
]

const impactHighlights = [
  'Reduces manual document search',
  'Enables instant knowledge access',
  'Supports multiple PDFs',
  'Production-ready backend',
]

export default function RagChatbot() {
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
            AI PDF Chatbot (RAG-Based)
          </h1>
          <p className="text-xl text-primary font-medium">
            Ask questions to your documents and get instant answers.
          </p>
        </motion.header>

        {/* Section 1: Overview */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            Overview
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-6">
            This system allows users to upload PDF documents and chat with them using AI. No more
            scrolling through pages — ask in plain language and get answers grounded in your docs.
          </p>
          <ul className="space-y-3">
            {[
              'Upload PDFs',
              'Ask questions in natural language',
              'Get accurate answers from documents',
              'See source references',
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
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {howItWorksSteps.map((step, i) => {
              const StepIcon = step.icon
              return (
                <div key={i} className="flex items-center gap-1.5 sm:gap-2">
                  <motion.div
                    className="flex flex-col items-center gap-1.5 min-w-[64px] sm:min-w-[80px]"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                      <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden />
                    </div>
                    <span className="text-[10px] sm:text-xs text-slate-400 text-center font-medium leading-tight">
                      {step.label}
                    </span>
                  </motion.div>
                  {i < howItWorksSteps.length - 1 && (
                    <HiOutlineArrowRight
                      className="w-3 h-3 sm:w-4 sm:h-4 text-primary/60 shrink-0 hidden sm:block"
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
              alt="RAG PDF Chatbot architecture: document ingestion, chunking, embeddings, vector database, query and response pipeline"
              className="w-full h-auto object-contain"
            />
          </div>
          <p className="mt-4 text-slate-400 text-sm max-w-xl">
            High-level flow: <strong className="text-slate-300">User</strong> →{' '}
            <strong className="text-slate-300">API</strong> →{' '}
            <strong className="text-slate-300">Embeddings</strong> →{' '}
            <strong className="text-slate-300">Vector Search</strong> →{' '}
            <strong className="text-slate-300">LLM</strong> →{' '}
            <strong className="text-slate-300">Response</strong>.
          </p>
        </SectionReveal>

        {/* Section 5: RAG Pipeline */}
        <SectionReveal className="mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-8">
            RAG pipeline
          </h2>
          <div className="flex flex-wrap items-stretch justify-center gap-2 sm:gap-3">
            {ragPipelineSteps.map((step, i) => {
              const StepIcon = step.icon
              return (
                <div key={i} className="flex items-center gap-1.5 sm:gap-2">
                  <motion.div
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-primary/25 bg-gradient-to-b from-primary/15 to-primary/5 px-3 py-3 min-w-[70px] sm:min-w-[84px] hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,217,255,0.12)] transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.04 }}
                  >
                    <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                      <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden />
                    </div>
                    <span className="text-[10px] font-medium text-slate-300 text-center leading-tight">
                      {step.label}
                    </span>
                  </motion.div>
                  {i < ragPipelineSteps.length - 1 && (
                    <HiOutlineArrowRight
                      className="w-4 h-4 text-primary/70 shrink-0 hidden sm:block self-center"
                      aria-hidden
                    />
                  )}
                </div>
              )
            })}
          </div>
          <p className="mt-6 text-center text-slate-500 text-sm">
            PDF → Chunking → Embeddings → Vector DB → Retrieval → LLM → Answer
          </p>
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
