import { motion, useReducedMotion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Understand',
    arabic: 'فهم البراند، الجمهور، الرسالة، والنبرة',
    description: 'Deep dive into the brand, audience, message, and tone — before any visual decision is made.',
  },
  {
    number: '02',
    title: 'Direction',
    arabic: 'تحديد الاتجاه البصري قبل التصميم',
    description: 'Define the visual direction, mood, and strategy — so every design decision is intentional, not arbitrary.',
  },
  {
    number: '03',
    title: 'System',
    arabic: 'بناء القواعد، القوالب، والـ visual language',
    description: 'Build the rules, templates, and visual language that make the brand consistent and scalable over time.',
  },
  {
    number: '04',
    title: 'Execution',
    arabic: 'تسليم أصول جاهزة للنشر والاستخدام',
    description: 'Deliver production-ready assets — organized, documented, and ready for immediate use.',
  },
]

export default function Process() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="process"
      style={{
        padding: '8rem 4rem',
        borderBottom: '1px solid var(--t07)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}
        >
          <span style={{ color: 'var(--accent)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>(04)</span>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t18)' }} />
          <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Process</span>
        </motion.div>

        <motion.h2
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            color: 'var(--text)',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            textTransform: 'uppercase',
            fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            margin: '0 0 5rem 0',
          }}
        >
          How I Work
        </motion.h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1px',
            backgroundColor: 'var(--grid-gap)',
          }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'var(--bg)',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.14 + 0.3 }}
                style={{
                  color: 'var(--accent-strong)',
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(2.8rem, 4vw, 4rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                }}
              >
                {step.number}
              </motion.span>

              <h3
                style={{
                  color: 'var(--text)',
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  margin: 0,
                }}
              >
                {step.title}
              </h3>

              <p
                dir="rtl"
                style={{
                  fontFamily: "'Cairo', sans-serif",
                  color: 'var(--accent-muted)',
                  fontSize: '0.88rem',
                  lineHeight: 1.85,
                  textAlign: 'right',
                  margin: 0,
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                }}
              >
                {step.arabic}
              </p>

              <p
                style={{
                  color: 'var(--t40)',
                  fontSize: '0.82rem',
                  lineHeight: 1.75,
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
