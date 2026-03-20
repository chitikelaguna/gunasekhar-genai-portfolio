import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** When navigating to /#section from another page, scroll to that section after mount. */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (pathname !== '/' || !hash) return
    const id = hash.slice(1)
    if (!id) return

    const el = document.getElementById(id)
    if (!el) return

    const scroll = () => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(scroll)
    })
  }, [pathname, hash])

  return null
}
