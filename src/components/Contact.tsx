
function GitHubIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="square" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2h-5L10 3H7a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg className="w-3 h-3 shrink-0 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="square" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-slate-800 bg-slate-900/40"
      aria-label="Contact"
    >
      <div className="max-w-6xl mx-auto px-6 py-24">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold text-slate-50">
            Get in <span className="text-green-400">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Links column */}
          <div>
            <p className="font-mono text-base text-slate-400 leading-relaxed mb-8 max-w-md">
              Open to software engineering roles, IT consulting, and cybersecurity work.
              If you have a real problem that needs solving, reach out.
            </p>

            <div className="flex flex-col gap-3">
              {/* GitHub */}
              <a
                href="https://github.com/mattper1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-mono text-sm text-slate-300 border border-slate-700 px-5 py-3 hover:border-slate-500 hover:text-slate-50 transition-all duration-150 cursor-pointer w-fit focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                <GitHubIcon />
                GitHub
                <ExternalIcon />
              </a>

              {/* Resume */}
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-3 font-mono text-sm font-bold text-slate-950 bg-green-400 px-5 py-3 hover:bg-green-300 active:bg-green-500 transition-colors duration-150 cursor-pointer w-fit focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                <DownloadIcon />
                Download Resume
              </a>
            </div>
          </div>

          {/* Terminal block */}
          <div className="border border-slate-700/50 bg-slate-950 p-0 overflow-hidden" aria-label="Contact details terminal">
            {/* Terminal chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900">
              <div className="w-3 h-3 rounded-full bg-red-500/50" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" aria-hidden="true" />
              <span className="font-mono text-xs text-slate-600 ml-2">contact.sh</span>
            </div>

            {/* Terminal body */}
            <div className="p-6 font-mono text-sm">
              {[
                { label: 'email', value: 'matthewperez.it@gmail.com', highlight: false },
                { label: 'status', value: 'Open to opportunities', highlight: true },
                { label: 'type', value: 'Full-time / Contract / Freelance', highlight: false },
                { label: 'response', value: 'Within 24 hours', highlight: false },
              ].map((row) => (
                <div key={row.label} className="flex gap-4 py-2.5 border-b border-slate-800/60 last:border-0">
                  <span className="text-slate-600 w-20 shrink-0">{row.label}</span>
                  <span className={row.highlight ? 'text-green-400' : 'text-slate-300'}>{row.value}</span>
                </div>
              ))}
              <div className="pt-3 flex items-center">
                <span className="blink text-green-400" aria-hidden="true">█</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-mono text-xs text-slate-700">
            © {new Date().getFullYear()} Matthew Perez. Built with React + Tailwind CSS.
          </span>
          <span className="font-mono text-xs text-slate-700 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400/60 inline-block" aria-hidden="true" />
            All systems operational
          </span>
        </div>
      </div>
    </section>
  )
}
