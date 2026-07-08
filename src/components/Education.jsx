import FadeIn from './FadeIn'
import { GraduationCap } from 'lucide-react'

const edu = [
  {
    school: 'Sri Eshwar College of Engineering',
    degree: 'B.E — CSE (Artificial Intelligence & Machine Learning)',
    score: 'CGPA: 7.4 (up to 4th Sem)',
    year: '2024 – 2028',
    current: true,
  },
  {
    school: 'Vishwa Sishya Vidyodaya School',
    degree: 'Higher Secondary (HSLC)',
    score: '75%',
    year: '2023 – 2024',
  },
  {
    school: 'Vishwa Sishya Vidyodaya School',
    degree: 'Secondary School (SSLC)',
    score: '85.4%',
    year: '2021 – 2022',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-24 bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// EDUCATION</span>
          <h2 className="section-title">Academic Background</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="relative">
          <div className="timeline-line hidden sm:block" aria-hidden="true" />

          <div className="flex flex-col gap-6">
            {edu.map((e, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="sm:pl-14 relative">
                  <div className="timeline-dot hidden sm:block" aria-hidden="true" />

                  <div className={`card p-6 ${e.current ? 'border-primary/40' : ''}`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-background border border-white/10 flex items-center justify-center text-accent flex-shrink-0">
                          <GraduationCap size={17} />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-textPrimary text-base leading-tight">{e.school}</h3>
                          <p className="font-body text-textMuted text-sm">{e.degree}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 flex flex-col items-end gap-1">
                        <span className="font-body text-xs text-textMuted">{e.year}</span>
                        {e.current && (
                          <span className="text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full font-body font-semibold">
                            Current
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="pl-12">
                      <span className="font-heading font-bold text-sm text-accent">{e.score}</span>
                    </div>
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
