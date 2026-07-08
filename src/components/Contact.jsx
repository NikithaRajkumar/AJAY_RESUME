import { useState } from 'react'
import FadeIn from './FadeIn'
import { Mail, Phone, Linkedin, Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:ajayshashtivel@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  const socials = [
    { icon: <Mail size={18} />, label: 'ajayshashtivel@gmail.com', href: 'mailto:ajayshashtivel@gmail.com' },
    { icon: <Phone size={18} />, label: '+91 9994099567', href: 'tel:+919994099567' },
    { icon: <Linkedin size={18} />, label: 'Ajay Shashtivel', href: 'https://linkedin.com/in/ajayshashtivel' },
  ]

  const inputCls = "w-full bg-background border border-white/10 rounded-xl px-4 py-3 font-body text-sm text-textPrimary placeholder-textMuted/50 focus:outline-none focus:border-accent transition-colors duration-200"

  return (
    <section id="contact" className="py-24 bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <span className="section-label">// GET IN TOUCH</span>
          <h2 className="section-title">Contact</h2>
          <hr className="divider" />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}
          <FadeIn delay={0.1}>
            <p className="font-body text-textPrimary text-lg leading-relaxed mb-8">
              Open to internships, collaborations, and exciting projects. Let&apos;s build something impactful together.
            </p>
            <div className="flex flex-col gap-4">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="card px-5 py-4 flex items-center gap-4 group"
                >
                  <span className="text-accent group-hover:text-primary transition-colors">{s.icon}</span>
                  <span className="font-body text-textMuted text-sm group-hover:text-textPrimary transition-colors">{s.label}</span>
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.2}>
            <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="font-body text-xs text-textMuted uppercase tracking-wider mb-1.5 block">Name</label>
                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                  placeholder="Your name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="email" className="font-body text-xs text-textMuted uppercase tracking-wider mb-1.5 block">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                  placeholder="your@email.com" className={inputCls} />
              </div>
              <div>
                <label htmlFor="message" className="font-body text-xs text-textMuted uppercase tracking-wider mb-1.5 block">Message</label>
                <textarea id="message" name="message" rows={4} required value={form.message} onChange={handleChange}
                  placeholder="What's on your mind?" className={`${inputCls} resize-none`} />
              </div>
              <button type="submit" className="btn-primary justify-center mt-1">
                <Send size={15} /> {sent ? 'Opening Mail Client…' : 'Send Message'}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
