import FadeIn from './FadeIn'
import { Trophy } from 'lucide-react'

const achievements = [
  {
    event: "HackITOn '25",
    position: '1st Place',
    rank: '🥇',
    detail: 'Hackathon — KPR College of Engineering',
    participants: '350+ participants',
    highlight: true,
  },
  {
    event: "Festronix '25",
    position: '1st Place',
    rank: '🥇',
    detail: 'Paper Presentation — K. Ramakrishna College of Technology',
    participants: null,
    highlight: true,
  },
  {
    event: "Neura Nexa '25",
    position: '1st Place',
    rank: '🥇',
    detail: 'Project Expo — KPR College of Engineering',
    participants: null,
    highlight: true,
  },
  {
    event: "Kadalkalam '25",
    position: '4th Place',
    rank: '🏅',
    detail: 'TN Startup — Won official TN Startup cards',
    participants: '300+ participants',
    highlight: false,
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// RECOGNITION</span>
          <h2 className="section-title">Achievements</h2>
          <hr className="divider" />
          <p className="font-body text-textMuted text-sm -mt-1 mb-8">
            4× Hackathon &amp; Competition Winner across Tamil Nadu
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((a, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div
                className="card p-6 h-full flex flex-col relative overflow-hidden"
                style={a.highlight ? { boxShadow: '0 0 28px rgba(245,166,35,0.12)', borderColor: 'rgba(245,166,35,0.3)' } : {}}
              >
                {/* Subtle amber top bar on 1st place */}
                {a.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: 'linear-gradient(90deg, #F5A623, #7C3AED)' }}
                    aria-hidden="true"
                  />
                )}

                <div className="text-4xl mb-3">{a.rank}</div>

                <span
                  className="font-body text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full self-start mb-3"
                  style={{ background: 'rgba(245,166,35,0.15)', color: '#F5A623' }}
                >
                  {a.position}
                </span>

                <h3 className="font-heading font-bold text-textPrimary text-lg mt-1 mb-2">{a.event}</h3>
                <p className="font-body text-textMuted text-sm leading-relaxed flex-1">{a.detail}</p>

                {a.participants && (
                  <p className="font-body text-textMuted/60 text-xs mt-3 flex items-center gap-1">
                    <Trophy size={11} className="text-accent" /> {a.participants}
                  </p>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
