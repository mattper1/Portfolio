import { useState, useEffect } from 'react'

const PC_GUIDE_URL = 'https://mattper1.github.io/PC-Website-Project/'

const navLinks = [
  { label: 'work', href: '#work' },
  { label: 'skills', href: '#skills' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-mono text-green-400 font-bold text-lg tracking-widest hover:text-green-300 transition-colors duration-150 cursor-pointer"
          aria-label="Matthew Perez — Home"
        >
          MP<span className="blink">_</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-slate-400 hover:text-slate-100 transition-colors duration-150 tracking-wider cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PC_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-green-400 border border-green-400/40 px-4 py-1.5 hover:bg-green-400/10 hover:border-green-400 transition-all duration-150 tracking-wider cursor-pointer"
          >
            PC Guide ↗
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-slate-400 hover:text-slate-100 transition-colors cursor-pointer p-1"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-6 py-5 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PC_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="font-mono text-sm text-green-400 border border-green-400/40 px-4 py-2.5 hover:bg-green-400/10 hover:border-green-400 transition-all text-center cursor-pointer"
          >
            PC Guide ↗
          </a>
        </div>
      )}
    </header>
  )
}
