import FadeIn from './FadeIn'

const categories = [
  {
    label: 'Languages',
    skills: ['Python', 'C', 'HTML', 'CSS', 'JavaScript', 'SQL'],
  },
  {
    label: 'Tools & Frameworks',
    skills: ['VS Code', 'Lovable AI', 'Canva', 'GitHub', 'Figma'],
  },
  {
    label: 'Prompt Engineering & AI',
    skills: ['Prompt Writing', 'Instruction Design', 'AI-Assisted Workflow Creation', 'Context Optimization', 'Prompt Debugging & Refinement', 'Generative AI Interaction'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// TECHNICAL ARSENAL</span>
          <h2 className="section-title">Skills</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className="card p-6 h-full">
                <p className="font-heading font-bold text-xs uppercase tracking-widest text-accent mb-4">
                  {cat.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(s => (
                    <span
                      key={s}
                      className="font-body text-sm px-3 py-1.5 rounded-full bg-background border border-white/10 text-textMuted hover:border-primary hover:text-primary transition-colors duration-200"
                    >
                      {s}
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
