import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { site } from '../../data/site'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Technical Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <motion.header
      className="sticky top-0 z-[100] border-b border-white/10 bg-[#0B0F17]/95 backdrop-blur-xl shadow-sm shadow-black/20"
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex flex-col">
          <span className="text-sm font-bold tracking-wider text-white">
            {site.name.toUpperCase()}
          </span>
          <span className="text-xs text-slate-500">{site.role}</span>
        </Link>
        <nav className="flex gap-6">
          {navLinks.map((link) => {
            const id = link.href.slice(1)
            if (isHome) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              )
            }
            return (
              <Link
                key={link.href}
                to={`/#${id}`}
                className="text-sm text-slate-400 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </motion.header>
  )
}
