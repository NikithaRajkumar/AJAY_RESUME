import FadeIn from './FadeIn'
import { Award, Code2, BookOpen } from 'lucide-react'

const certs = [
  {
    icon: <Code2 size={20} />,
    title: 'SkillRack',
    subtitle: '755+ Problems Solved',
    badge: '755+',
  },
  {
    icon: <Award size={20} />,
    title: 'C Programming Training',
    subtitle: 'Completion Certificate',
    badge: 'IIT Bombay',
  },
  {
    icon: <BookOpen size={20} />,
    title: 'Programming in Java',
    subtitle: 'NPTEL Certification',
    badge: 'NPTEL',
  },
  {
    icon: <BookOpen size={20} />,
    title: 'Design Thinking',
    subtitle: 'NPTEL Certification',
    badge: 'NPTEL',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// CREDENTIALS</span>
          <h2 className="section-title">Certifications</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((c, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="card p-5 h-full flex flex-col">
                <div className="w-10 h-10 rounded-xl bg-background border border-white/10 flex items-center justify-center text-accent mb-4">
                  {c.icon}
                </div>
                <span
                  className="font-body text-xs font-bold px-2.5 py-1 rounded-full self-start mb-3"
                  style={{ background: 'rgba(245,166,35,0.15)', color: '#F5A623' }}
                >
                  {c.badge}
                </span>
                <h3 className="font-heading font-bold text-textPrimary text-sm leading-snug mb-1">{c.title}</h3>
                <p className="font-body text-textMuted text-xs">{c.subtitle}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
