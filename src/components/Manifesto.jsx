import { motion, useReducedMotion } from 'framer-motion'

const statements = [
  {
    arabic: 'بوست حلو مش كفاية لو مفيش نظام.',
    en: 'A nice post means nothing without a system behind it.',
  },
  {
    arabic: 'البراند القوي محتاج ظهور ثابت، واضح، ومتماسك.',
    en: 'A strong brand needs a consistent, clear, and cohesive presence.',
  },
  {
    arabic: 'التصميم يبدأ من الفهم، مش من الشكل.',
    en: 'Design starts from understanding, not from aesthetics.',
  },
]

function SectionLabel({ number, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '5rem' }}
    >
      <span style={{ color: 'var(--accent)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
        ({number})
      </span>
      <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t18)' }} />
      <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
        {label}
      </span>
    </motion.div>
  )
}

export default function Manifesto() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="manifesto"
      style={{
        padding: '8rem 4rem',
        borderBottom: '1px solid var(--t07)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionLabel number="01" label="Manifesto" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {statements.map((stmt, i) => (
            <motion.div
              key={i}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              dir="rtl"
              style={{
                borderBottom: i < statements.length - 1 ? '1px solid var(--t07)' : 'none',
                padding: '3.5rem 0',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cairo', sans-serif",
                  fontSize: 'clamp(1.4rem, 3.5vw, 3rem)',
                  lineHeight: 1.75,
                  color: 'var(--text)',
                  textAlign: 'right',
                  fontWeight: 400,
                  margin: 0,
                  maxWidth: '100%',
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                }}
              >
                {stmt.arabic}
              </p>
              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 'clamp(0.78rem, 1vw, 0.88rem)',
                  color: 'var(--t28)',
                  textAlign: 'right',
                  fontWeight: 300,
                  marginTop: '0.75rem',
                  letterSpacing: '0.05em',
                }}
              >
                {stmt.en}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
