import { motion } from 'framer-motion'
import { aboutIntro, whatIBuild, edifyFeatured, aboutStack } from '../../../data/aboutSection'
import { getTechIcon } from '../../../utils/techIcons'
import AnimatedSection from '../../ui/AnimatedSection'
import AboutIntro from './AboutIntro'
import AboutBuildCards from './AboutBuildCards'
import AboutFeaturedCard from './AboutFeaturedCard'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function About() {
  return (
    <AnimatedSection
      id="about"
      className="scroll-mt-20 py-20 lg:py-24 border-t border-white/5"
      ariaLabelledBy="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="about-heading"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          About
        </motion.h2>
        <motion.p
          className="underline-gradient text-2xl sm:text-3xl font-bold text-white mb-10 max-w-2xl leading-tight pb-1"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gradient-animated">Product-minded GenAI engineering</span>
        </motion.p>

        <AboutIntro lines={aboutIntro} />
        <AboutBuildCards items={whatIBuild} />
        <AboutFeaturedCard featured={edifyFeatured} />

        {/* Tech stack — icon grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-sm font-semibold text-white mb-6">
            Stack I ship with
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-4">
            {aboutStack.map((tech, i) => {
              const Icon = getTechIcon(tech.key)
              return (
                <motion.div
                  key={tech.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  whileHover={{
                    scale: 1.08,
                    y: -4,
                    transition: { type: 'spring', stiffness: 400, damping: 22 },
                  }}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm py-5 px-3 cursor-default hover:border-primary/40 hover:bg-primary/5 hover:shadow-[0_0_24px_rgba(0,217,255,0.15)] transition-colors duration-300"
                >
                  {Icon ? (
                    <Icon className="w-8 h-8 text-primary" aria-hidden />
                  ) : (
                    <span className="text-xl font-mono text-primary">◇</span>
                  )}
                  <span className="text-[10px] sm:text-xs text-center text-slate-400 font-medium leading-tight">
                    {tech.name}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
