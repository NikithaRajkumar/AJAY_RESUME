export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center bg-background">
      <p className="font-body text-textMuted text-sm">
        Designed &amp; Built by{' '}
        <span className="gradient-text font-heading font-bold">Ajay Shashtivel</span>
        {' '}· {new Date().getFullYear()}
      </p>
    </footer>
  )
}
