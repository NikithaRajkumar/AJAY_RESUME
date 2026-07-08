import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['About', 'Education', 'Experience', 'Projects', 'Skills', 'Achievements', 'Certifications', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/10' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="gradient-text font-heading font-black text-xl tracking-tight"
        >
          AS
        </button>

        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l}>
              <button
                onClick={() => go(l)}
                className="font-body text-sm text-textMuted hover:text-textPrimary transition-colors duration-200 tracking-wide"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-textMuted hover:text-textPrimary"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-white/10 px-4 pb-4 pt-1">
          {links.map(l => (
            <button
              key={l}
              onClick={() => go(l)}
              className="block w-full text-left py-3 text-sm text-textMuted hover:text-textPrimary transition-colors border-b border-white/5 last:border-0 font-body tracking-wide"
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
