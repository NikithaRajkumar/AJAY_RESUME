import FadeIn from './FadeIn'
import { Code2, Cpu, BarChart3 } from 'lucide-react'

const highlights = [
  { icon: <Code2 size={20} />, label: 'MERN + Django', desc: 'Full-stack web development' },
  { icon: <Cpu size={20} />, label: 'AI/ML & Hardware', desc: 'ESP32, TFLite, YOLOv8' },
  { icon: <BarChart3 size={20} />, label: 'Data Analytics', desc: 'Real-world datasets & viz' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// WHO I AM</span>
          <h2 className="section-title">About Me</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn delay={0.1}>
            <p className="font-body text-textPrimary text-lg leading-relaxed mb-4">
              I&apos;m a <span className="text-primary font-semibold">CSE (AI/ML) undergrad</span> at Sri Eshwar College of Engineering (2024–2028), passionate about building AI-integrated web and hardware solutions that solve real problems.
            </p>
            <p className="font-body text-textMuted leading-relaxed mb-4">
              With strong hands-on experience across the <span className="text-primary font-medium">MERN stack</span>, <span className="text-accent font-medium">Django</span>, data analytics, and prompt engineering, I bridge the gap between cutting-edge AI and practical product development.
            </p>
            <p className="font-body text-textMuted leading-relaxed">
              A 4× hackathon &amp; competition winner, I thrive in fast-paced environments where ideas become working prototypes.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="grid gap-4">
              {highlights.map((h, i) => (
                <div key={i} className="card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-white/10 flex items-center justify-center text-accent flex-shrink-0">
                    {h.icon}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-textPrimary text-sm">{h.label}</p>
                    <p className="font-body text-textMuted text-xs">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
