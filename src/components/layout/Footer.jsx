import { site } from '../../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-6">
      <div className="mx-auto max-w-5xl px-4 text-center text-sm text-slate-500">
        {site.footerText}
      </div>
    </footer>
  )
}
