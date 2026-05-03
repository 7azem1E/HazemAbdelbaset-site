import { motion } from 'framer-motion'

export default function SectionHeader({ number, label, align = 'left', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        marginBottom: '3rem',
      }}
      className={className}
    >
      <span
        style={{
          color: 'var(--accent)',
          fontSize: '0.68rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        ({number})
      </span>
      <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t18)' }} />
      <span
        style={{
          color: 'var(--t28)',
          fontSize: '0.68rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {label}
      </span>
    </motion.div>
  )
}
