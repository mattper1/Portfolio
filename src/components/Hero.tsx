import { useState, useEffect } from 'react'

const PC_GUIDE_URL = 'https://mattper1.github.io/PC-Website-Project/'

const roles = [
  'Software Engineer',
  'IT Specialist',
  'Cybersecurity',
  'PC Builder',
]

function useTypewriter(words: string[], typingSpeed = 80, eraseSpeed = 40, pauseMs = 2200) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    const target = words[index]
    if (!erasing) {
      if (text.length < target.length) {
        const t = setTimeout(() => setText(target.slice(0, text.length + 1)), typingSpeed)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setErasing(true), pauseMs)
        return () => clearTimeout(t)
      }
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), eraseSpeed)
        return () => clearTimeout(t)
      } else {
        setErasing(false)
        setIndex((i) => (i + 1) % words.length)
      }
    }
  }, [text, erasing, index, words, typingSpeed, eraseSpeed, pauseMs])

  return text
}

export default function Hero() {
  const role = useTypewriter(roles)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
      aria-label="Introduction"
    >
      {/* Gradient fade bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(15,23,42,0.4) 0%, transparent 40%, rgba(2,6,23,0.9) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Green ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%',
          right: '10%',
          width: '480px',
          height: '480px',
          background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        {/* Name */}
        <h1 className="font-mono font-bold text-slate-50 mb-5 leading-none tracking-tight" style={{ fontSize: 'clamp(2.6rem, 8vw, 5.5rem)' }}>
          Matthew
          <br />
          <span className="text-green-400 green-glow-text">Perez</span>
        </h1>

        {/* Typewriter role */}
        <div className="font-mono text-xl sm:text-2xl text-slate-400 mb-7 flex items-center h-8" aria-live="polite" aria-label={`Role: ${role}`}>
          <span className="text-cyan-400 select-none mr-2 shrink-0">{'// '}</span>
          <span className="text-slate-200">{role}</span>
          <span className="blink text-green-400 ml-0.5 select-none" aria-hidden="true">█</span>
        </div>

        {/* Tagline */}
        <p className="font-mono text-base sm:text-lg text-slate-400 max-w-lg mb-10 leading-relaxed">
          I build things from scratch.{' '}
          <span className="text-slate-200">I fix broken systems.</span>
          <br />
          <span className="text-slate-500 text-sm mt-1 block">
            BS Math &amp; CS · Freelance IT since 2021
          </span>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-3">
          <a
            href="/resume.pdf"
            download
            className="font-mono text-sm font-bold bg-green-400 text-slate-950 px-6 py-3 hover:bg-green-300 active:bg-green-500 transition-colors duration-150 cursor-pointer tracking-wide focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            Download Resume
          </a>
          <a
            href={PC_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm border border-green-400/40 text-green-400 px-6 py-3 hover:bg-green-400/10 hover:border-green-400 transition-all duration-150 cursor-pointer tracking-wide focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            PC Guide ↗
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-6 font-mono text-xs text-slate-700 flex items-center gap-2" aria-hidden="true">
          <span>scroll_down</span>
          <svg className="w-3 h-3 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeWidth={2} d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
