import { motion } from 'framer-motion'
import { site } from '../../../data/site'
import AnimatedSection from '../../ui/AnimatedSection'

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="scroll-mt-24 py-20">
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2">
          Connect
        </h2>
        <p className="text-slate-400 text-lg max-w-xl">
          Get in touch for opportunities and collaboration.
        </p>
      </motion.div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.contact.map((item, i) => (
          <motion.div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.08] hover:shadow-[0_0_28px_rgba(0,217,255,0.2)]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">{item.label}</p>
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium text-primary hover:text-primary/90 transition-colors"
              >
                {item.value}
              </a>
            ) : (
              <p className="text-sm text-slate-300">{item.value}</p>
            )}
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  )
}
