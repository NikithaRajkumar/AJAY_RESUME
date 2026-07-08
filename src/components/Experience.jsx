import FadeIn from './FadeIn'
import { Briefcase } from 'lucide-react'

const exp = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'EduCentro Pvt. Ltd.',
    period: 'Dec 2025',
    points: [
      'Worked on MERN stack development covering frontend and backend implementation.',
      'Built POCs, handled AWS deployment, troubleshooting, and documentation following SDLC.',
    ],
  },
  {
    role: 'Django Developer Intern',
    company: 'Pinesphere Solutions',
    period: 'Jan 2026',
    points: [
      'Worked on web application development using Django.',
      'Focused on backend development, database integration, and basic API implementation.',
    ],
  },
  {
    role: 'Data Analytics Intern',
    company: 'Intellect Design Arena Limited',
    period: 'May – Jun 2026',
    points: [
      'Focused on data processing, analysis, and visualization techniques.',
      'Hands-on exposure to real-world datasets and analytical tools following structured project workflows.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// WORK HISTORY</span>
          <h2 className="section-title">Experience</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="relative">
          <div className="timeline-line hidden sm:block" aria-hidden="true" />

          <div className="flex flex-col gap-6">
            {exp.map((e, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="sm:pl-14 relative">
                  <div className="timeline-dot hidden sm:block" aria-hidden="true" />

                  <div className="card p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-background border border-white/10 flex items-center justify-center text-accent flex-shrink-0">
                          <Briefcase size={17} />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-textPrimary text-base leading-tight">{e.role}</h3>
                          <p className="font-body text-sm font-medium text-primary">{e.company}</p>
                        </div>
                      </div>
                      <span className="font-body text-xs text-textMuted bg-white/5 border border-white/10 px-3 py-1 rounded-full flex-shrink-0">
                        {e.period}
                      </span>
                    </div>
                    <ul className="space-y-2 pl-12">
                      {e.points.map((pt, j) => (
                        <li key={j} className="font-body text-textMuted text-sm leading-relaxed flex gap-2">
                          <span className="text-accent mt-1.5 flex-shrink-0 text-xs">▸</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
