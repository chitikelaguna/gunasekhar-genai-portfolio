import { useState } from 'react'
import { motion } from 'framer-motion'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero/Hero'
import About from './components/sections/About/About'
import Experience from './components/sections/Experience/Experience'
import Education from './components/sections/Education/Education'
import Projects from './components/sections/Projects/Projects'
import TechnicalSkills from './components/sections/TechnicalSkills/TechnicalSkills'
import Contact from './components/sections/Contact/Contact'
import ArchitectureModal from './components/visualization/ArchitectureModal'
import CursorGlow from './components/ui/CursorGlow'
import AIGridBackground from './components/ui/AIGridBackground'
import ScrollToHash from './components/ui/ScrollToHash'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
import CrmAgent from './pages/project-details/CrmAgent'
import MockInterview from './pages/project-details/MockInterview'
import RagAssessment from './pages/project-details/RagAssessment'
import RagChatbot from './pages/project-details/RagChatbot'

function HomePage() {
  const [architectureProject, setArchitectureProject] = useState(null)

  return (
    <>
      <ScrollProgressBar />
      <CursorGlow />
      <Navbar />
      {/* Hero full-width so nav sits clearly on top; rest of page stays in main */}
      <Hero />
      <motion.main
        className="mx-auto max-w-6xl px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <About />
        <Experience />
        <Education />
        <Projects onViewArchitecture={setArchitectureProject} />
        <TechnicalSkills />
        <Contact />
      </motion.main>
      <Footer />
      <ArchitectureModal
        isOpen={Boolean(architectureProject)}
        onClose={() => setArchitectureProject(null)}
        projectTitle={architectureProject?.title}
      />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="relative min-h-screen bg-[#0B0F17] text-white">
        <AIGridBackground className="z-0" />
        <div className="relative z-10">
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/crm-ai-agent" element={<CrmAgent />} />
          <Route path="/projects/mock-interview" element={<MockInterview />} />
          <Route path="/projects/rag-assessment" element={<RagAssessment />} />
          <Route path="/projects/rag-chatbot" element={<RagChatbot />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
