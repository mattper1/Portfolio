const skillGroups = [
  {
    index: '01',
    title: 'Hardware',
    accent: 'green' as const,
    skills: [
      'Custom PC Builds from Scratch',
      'Component Selection & Compatibility',
      'OS Installation & Config',
      'Thermal & Power Management',
      'BIOS / UEFI Setup',
      'Troubleshooting & Repair',
      'Cable Management',
    ],
  },
  {
    index: '02',
    title: 'Networking & Security',
    accent: 'cyan' as const,
    skills: [
      'Network Configuration',
      'Firewall & VPN Setup',
      'Security Hardening',
      'Vulnerability Assessment',
      'Active Directory Basics',
      'Incident Response',
      'Wireless Security',
    ],
  },
  {
    index: '03',
    title: 'Software & Dev',
    accent: 'slate' as const,
    skills: [
      'HTML / CSS / JavaScript',
      'React',
      'Python',
      'Firebase',
      'Git & GitHub',
      'Linux CLI',
      'Windows Server',
    ],
  },
]

const accentMap = {
  green: {
    border: 'border-green-400/25',
    label: 'text-green-400',
    bullet: 'text-green-400',
  },
  cyan: {
    border: 'border-cyan-400/20',
    label: 'text-cyan-400',
    bullet: 'text-cyan-400',
  },
  slate: {
    border: 'border-slate-700/50',
    label: 'text-slate-400',
    bullet: 'text-slate-500',
  },
}

const stats = [
  { value: '3+', label: 'Years IT Support', detail: 'Freelance since 2021' },
  { value: 'BS', label: 'Math & CS', detail: 'Degree earned' },
  { value: '10+', label: 'Custom PC Builds', detail: 'Start to finish' },
]

export default function HardwareSkills() {
  return (
    <section
      id="skills"
      className="border-t border-b border-slate-800 bg-slate-900/40"
      aria-label="Skills and tools"
    >
      <div className="max-w-6xl mx-auto px-6 py-24">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold text-slate-50">
            Skills &amp;{' '}
            <span className="text-green-400">Tools</span>
          </h2>
        </div>

        {/* Skill columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {skillGroups.map((group) => {
            const a = accentMap[group.accent]
            return (
              <div
                key={group.index}
                className={`border ${a.border} bg-slate-950 p-6`}
              >
                <div className={`font-mono text-xs ${a.label} mb-5 tracking-widest uppercase`}>
                  {group.title}
                </div>
                <ul className="space-y-2.5" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill} className="font-mono text-sm text-slate-300 flex items-start gap-2.5">
                      <span className={`${a.bullet} mt-0.5 shrink-0`} aria-hidden="true">▸</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Stats bar */}
        <div className="border border-slate-800 bg-slate-950 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-green-400/30 pl-5">
                <div className="font-mono text-3xl font-bold text-green-400">{s.value}</div>
                <div className="font-mono text-sm text-slate-300 mt-1">{s.label}</div>
                <div className="font-mono text-xs text-slate-600 mt-0.5">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
