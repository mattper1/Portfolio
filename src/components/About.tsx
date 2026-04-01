const facts = [
  ['Role', 'Software Eng / IT'],
  ['Degree', 'BS Math & CS'],
  ['Freelancing', 'Since 2021'],
  ['Focus', 'Security · Backend · Systems'],
  ['Location', 'United States'],
]

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24" aria-label="About Matthew">
      {/* Section header */}
      <div className="mb-12">
        <h2 className="font-mono text-3xl sm:text-4xl font-bold text-slate-50">
          About <span className="text-green-400">Me</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Bio */}
        <div className="lg:col-span-3 space-y-5">
          <p className="font-mono text-base text-slate-300 leading-relaxed">
            I'm a 23-year-old developer and IT specialist with a BS in Mathematics and Computer Science.
            I've been doing freelance IT support since 2021 — hardware diagnosis, OS installs,
            networking, and security work for real clients with real problems.
          </p>
          <p className="font-mono text-base text-slate-300 leading-relaxed">
            My focus is software engineering, cybersecurity, and systems that actually hold up
            under load. I don't "leverage synergies." I write code, fix broken setups, and keep
            learning. If something is worth doing, I take it all the way.
          </p>
          <p className="font-mono text-base text-slate-300 leading-relaxed">
            The PC Guide started as a thesis and became a full technical resource with real
            benchmarks. That's the kind of work I do — no fluff, just documented results.
          </p>

          {/* Decorative code comment */}
          <div className="border-l-2 border-slate-700 pl-4 mt-6">
            <p className="font-mono text-sm text-slate-600">
              {'/* Currently open to full-time and contract roles in'}
              <br />
              {'   software engineering, IT, and security. */'}
            </p>
          </div>
        </div>

        {/* Quick facts */}
        <div className="lg:col-span-2">
          <div className="border border-slate-700/50 bg-slate-900 p-6">
            <div className="font-mono text-xs text-green-400 mb-5 tracking-widest uppercase" aria-hidden="true">
              [ quick_facts ]
            </div>
            <dl className="space-y-3">
              {facts.map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between items-center border-b border-slate-800/80 pb-2.5 gap-4"
                >
                  <dt className="font-mono text-sm text-slate-500 shrink-0">{key}</dt>
                  <dd className="font-mono text-sm text-slate-200 text-right">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
