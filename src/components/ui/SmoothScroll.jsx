import { useEffect, useRef } from 'react'

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    let lenis
    let rafId

    const init = async () => {
      const Lenis = (await import('lenis')).default
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        smoothTouch: false,
      })
      lenisRef.current = lenis

      function raf(time) {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    }

    init()

    const handleClick = (e) => {
      const target = e.target.closest('a[href*="#"]')
      if (!target || target.getAttribute('href') === '#') return
      const href = target.getAttribute('href') || ''
      const hashIndex = href.indexOf('#')
      if (hashIndex === -1) return
      const id = href.slice(hashIndex + 1).split(/[?]/)[0]
      if (!id) return
      const el = document.getElementById(id)
      if (el) {
        e.preventDefault()
        lenisRef.current?.scrollTo(el, { offset: -80 })
      }
    }

    document.addEventListener('click', handleClick, true)
    return () => {
      document.removeEventListener('click', handleClick, true)
      if (rafId) cancelAnimationFrame(rafId)
      lenisRef.current?.destroy()
    }
  }, [])

  return children
}
