import { motion } from 'framer-motion'
import { Download, FolderOpen, Mail, Linkedin, Phone, Trophy } from 'lucide-react'
import { useEffect, useRef } from 'react'

function ParticleCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + 0.4,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
      amber: Math.random() > 0.5,
      o: Math.random() * 0.45 + 0.1,
    }))
    let raf
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.amber ? `rgba(245,166,35,${p.o})` : `rgba(124,58,237,${p.o})`
        ctx.fill()
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > W) p.dx *= -1
        if (p.y < 0 || p.y > H) p.dy *= -1
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 pointer-events-none" aria-hidden="true" />
}

const stagger = { show: { transition: { staggerChildren: 0.12 } } }
const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } }

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg bg-background">
      <ParticleCanvas />

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

        {/* Text side */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          {/* Winner badge */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-surface border border-white/10 rounded-full px-4 py-1.5 text-xs font-semibold text-primary mb-6 font-body">
            <Trophy size={13} className="text-primary" />
            4× Hackathon &amp; Competition Winner
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-4">
            <span className="gradient-text">Ajay</span>
            <br />
            <span className="text-textPrimary">Shashtivel</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="font-body text-textMuted text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            CSE (AI/ML) Undergrad &mdash; Building AI-Powered Products &amp; Hackathon Winner
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            <a href="/resume.pdf" download className="btn-primary">
              <Download size={15} /> Download Resume
            </a>
            <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="btn-outline">
              <FolderOpen size={15} /> View Projects
            </button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-outline">
              <Mail size={15} /> Let&apos;s Connect
            </button>
          </motion.div>

          {/* Social icons */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 justify-center lg:justify-start">
            {[
              { href: 'https://linkedin.com/in/ajayshashtivel', icon: <Linkedin size={17} />, label: 'LinkedIn' },
              { href: 'mailto:ajayshashtivel@gmail.com', icon: <Mail size={17} />, label: 'Email' },
              { href: 'tel:+919994099567', icon: <Phone size={17} />, label: 'Phone' },
            ].map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                aria-label={s.label}
                className="bg-surface border border-white/10 hover:border-accent p-2.5 rounded-full text-textMuted hover:text-accent transition-all duration-200">
                {s.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72">
            {/* Spinning gradient ring */}
            <div className="absolute inset-0 rounded-full p-[2px] animate-[spin_10s_linear_infinite]"
              style={{ background: 'linear-gradient(135deg, #F5A623, #7C3AED, #22D3EE)' }}>
              <div className="w-full h-full rounded-full bg-background" />
            </div>
            <div className="absolute inset-[3px] rounded-full overflow-hidden bg-surface flex items-center justify-center">
              <img
                src="/photo.jpeg"
                alt="Ajay Shashtivel"
                className="w-full h-full object-cover rounded-full"
                onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
              />
              <div className="hidden w-full h-full items-center justify-center flex-col gap-2 text-textMuted">
                <span className="text-5xl font-heading font-black gradient-text">AS</span>
                <span className="text-xs font-body">Add photo.jpg to /public</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-textMuted text-xs font-body"
      >
        <span>scroll</span>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, #F5A623, transparent)' }} />
      </motion.div>
    </section>
  )
}
