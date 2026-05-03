import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CTASection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        padding: '10rem 4rem',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, var(--accent), transparent 65%)',
          opacity: 0.045,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '4rem' }}
        >
          <span style={{ color: 'var(--accent)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>(06)</span>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t18)' }} />
          <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Let's Work</span>
        </motion.div>

        {/* Headlines */}
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            color: 'var(--text)',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            textTransform: 'uppercase',
            fontSize: 'clamp(2rem, 5.5vw, 4.8rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            margin: '0 0 0.5rem 0',
          }}
        >
          Your brand may not
          <br />
          need more posts.
        </motion.h2>
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            color: 'var(--accent)',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            textTransform: 'uppercase',
            fontSize: 'clamp(2rem, 5.5vw, 4.8rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            margin: '0 0 3rem 0',
          }}
        >
          It may need a system.
        </motion.h2>

        {/* Arabic */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.2 }}
          dir="rtl"
          style={{ marginBottom: '4rem' }}
        >
          <p
            style={{
              fontFamily: "'Cairo', sans-serif",
              fontSize: 'clamp(1rem, 1.8vw, 1.5rem)',
              lineHeight: 2,
              color: 'var(--t40)',
              margin: 0,
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            براندك مش محتاج بوستات أكتر.
            <br />
            يمكن محتاج نظام.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.35 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
        >
          <Link
            to="/start-project"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '1.1rem 2.5rem',
              backgroundColor: 'var(--btn-bg)',
              color: 'var(--btn-text)',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background-color 0.3s ease, transform 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--btn-hover)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--btn-bg)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Start a project
            <span style={{ fontSize: '1rem' }}>↗</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <a
              href="https://www.linkedin.com/in/hazem-abdelbaset"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--t40)', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--t40)')}
            >
              LinkedIn
            </a>
            <span style={{ color: 'var(--t10)', fontSize: '1rem' }}>·</span>
            <a
              href="https://www.behance.net/hazem-abdelbaset"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--t40)', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--t40)')}
            >
              Behance
            </a>
            <span style={{ color: 'var(--t10)', fontSize: '1rem' }}>·</span>
            <a
              href="mailto:hazem.a.abduallh@gmail.com"
              style={{ color: 'var(--t40)', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--t40)')}
            >
              Email
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
