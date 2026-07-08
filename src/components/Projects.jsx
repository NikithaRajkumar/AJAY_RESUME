import FadeIn from './FadeIn'
import { Shield, Heart } from 'lucide-react'

const projects = [
  {
    icon: <Shield size={22} />,
    name: 'SafeRide Rewards',
    year: '2025',
    desc: 'AI-powered road safety app enabling citizens to report helmetless riders via GPS-tagged photos. Integrated AI-based verification with a digital rewards system redeemable at petrol bunks, fostering community accountability and reducing road accident risks.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'GPS Geofencing', 'OCR', 'YOLOv8'],
  },
  {
    icon: <Heart size={22} />,
    name: 'Heartify',
    year: '2025',
    desc: 'A portable AI-based ECG monitor using AD8232 and ESP32 to capture and analyze heart signals. Android app shows live ECG, detects abnormalities, and sends GPS alerts to emergency contacts — a low-cost continuous heart monitoring solution.',
    tech: ['ESP32', 'AD8232', 'TFLite', 'Arduino IDE', 'Firebase', 'Android'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// WHAT I&apos;VE BUILT</span>
          <h2 className="section-title">Projects</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="card p-6 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-background border border-white/10 flex items-center justify-center text-accent">
                    {p.icon}
                  </div>
                  <span className="font-body text-xs text-textMuted bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                    {p.year}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-textPrimary text-xl mb-3">{p.name}</h3>
                <p className="font-body text-textMuted text-sm leading-relaxed flex-1 mb-5">{p.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map(t => (
                    <span
                      key={t}
                      className="font-body text-xs px-2.5 py-1 rounded-full bg-background border border-white/10 text-textMuted hover:border-accent hover:text-accent transition-colors duration-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
