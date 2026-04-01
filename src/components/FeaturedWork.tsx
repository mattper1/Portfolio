const PC_GUIDE_URL = 'https://mattper1.github.io/PC-Website-Project/'

const projects = [
  {
    id: 'pc-guide',
    index: '01',
    title: 'The Ultimate PC Building & Optimization Guide',
    description:
      'A thesis-based technical reference covering every stage of a custom PC build — component selection, compatibility checks, assembly walkthroughs, cable management, BIOS/UEFI setup, and OS tuning. Paired with real-world benchmark analysis using Cinebench R23, 3DMark, and OCCT to validate performance targets.',
    tags: ['HTML / CSS / JS', 'Cinebench R23', '3DMark', 'OCCT', 'Thesis-based', 'Benchmarks'],
    link: PC_GUIDE_URL,
    status: 'Live',
    primary: true,
  },
  {
    id: 'rpi-camera',
    index: '02',
    title: 'Raspberry Pi Camera System',
    description:
      'Automated image capture system running on a Raspberry Pi. HTML/CSS/JS frontend, Firebase backend for persistent data storage, JSON-based rules engine for trigger logic, and GitHub for version control. Captures and logs data without manual input.',
    tags: ['Raspberry Pi', 'Firebase', 'HTML/CSS/JS', 'JSON Rules', 'GitHub'],
    link: null,
    status: 'Personal Project',
    primary: false,
  },
] as const

function ArrowIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="square" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  )
}

export default function FeaturedWork() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-6 py-24">
      {/* Section header */}
      <div className="mb-12">
        <h2 className="font-mono text-3xl sm:text-4xl font-bold text-slate-50">
          Featured{' '}
          <span className="text-green-400">Work</span>
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        {/* Primary card — PC Guide */}
        <article className="group relative border border-green-400/25 bg-slate-900 p-8 card-lift green-glow-border">
          {/* Top row */}
          <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
            <span className="font-mono text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-2.5 py-1 shrink-0">
              {projects[0].status}
            </span>
          </div>

          <h3 className="font-mono text-2xl sm:text-3xl font-bold text-slate-50 mb-4 leading-tight max-w-3xl">
            {projects[0].title}
          </h3>

          <p className="font-mono text-sm text-slate-400 leading-relaxed mb-6 max-w-3xl">
            {projects[0].description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-7">
            {projects[0].tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs text-slate-400 border border-slate-700/70 bg-slate-800/60 px-2.5 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            href={projects[0].link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-mono text-sm text-green-400 border border-green-400/40 px-5 py-2.5 hover:bg-green-400/10 hover:border-green-400 transition-all duration-150 cursor-pointer group/btn focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            View Live Project
            <span className="group-hover/btn:translate-x-0.5 transition-transform duration-150">
              <ArrowIcon />
            </span>
          </a>

          {/* Decorative left accent bar */}
          <div
            className="absolute left-0 top-8 bottom-8 w-0.5 bg-green-400/40"
            aria-hidden="true"
          />
        </article>

        {/* Secondary cards row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.slice(1).map((project) => (
            <article
              key={project.id}
              className="group border border-slate-700/50 bg-slate-900 p-6 card-lift hover:border-slate-600 transition-colors duration-150"
            >
              <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
                <span className="font-mono text-xs text-slate-500 border border-slate-700/60 px-2 py-0.5 shrink-0">
                  {project.status}
                </span>
              </div>

              <h3 className="font-mono text-lg font-bold text-slate-100 mb-3 leading-snug">
                {project.title}
              </h3>

              <p className="font-mono text-sm text-slate-400 leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs text-slate-500 border border-slate-700/50 bg-slate-800/40 px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          {/* "More coming" placeholder */}
          <div className="border border-dashed border-slate-800 bg-slate-900/30 p-6 flex items-center justify-center">
            <span className="font-mono text-sm text-slate-600">// more_projects coming</span>
          </div>
        </div>
      </div>
    </section>
  )
}
