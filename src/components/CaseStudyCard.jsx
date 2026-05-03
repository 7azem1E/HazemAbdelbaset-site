import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CaseStudyCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderBottom: '1px solid var(--t07)',
        padding: '3rem 4rem',
        margin: '0 -4rem',
        transition: 'background-color 0.3s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-hover)' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem', flex: 1 }}>
          <span
            style={{
              color: 'rgba(var(--accent-rgb), 0.4)',
              fontSize: '0.68rem',
              letterSpacing: '0.25em',
              fontFamily: 'monospace',
              paddingTop: '0.6rem',
              flexShrink: 0,
            }}
          >
            {project.index}
          </span>

          <div style={{ flex: 1 }}>
            <p
              style={{
                color: 'var(--t40)',
                fontSize: '0.65rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                margin: '0 0 0.5rem 0',
                fontWeight: 400,
              }}
            >
              {project.category} · {project.year}
            </p>

            <h3
              style={{
                color: 'var(--text)',
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                fontSize: 'clamp(1.3rem, 2.5vw, 2.2rem)',
                margin: '0 0 0.75rem 0',
                lineHeight: 1.1,
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--accent-strong)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text)')}
            >
              {project.name}
            </h3>

            <p
              style={{
                color: 'var(--t55)',
                fontSize: 'clamp(0.88rem, 1.2vw, 1rem)',
                lineHeight: 1.7,
                fontWeight: 300,
                fontStyle: 'italic',
                margin: '0 0 0.75rem 0',
                maxWidth: '460px',
              }}
            >
              "{project.headline}"
            </p>

            <p
              style={{
                color: 'var(--t40)',
                fontSize: '0.85rem',
                lineHeight: 1.75,
                fontWeight: 300,
                maxWidth: '440px',
                margin: 0,
              }}
            >
              {project.shortDescription}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    color: 'var(--t28)',
                    fontSize: '0.62rem',
                    border: '1px solid var(--t07)',
                    padding: '0.2rem 0.65rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <Link
          to={`/work/${project.slug}`}
          style={{
            alignSelf: 'center',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'rgba(var(--accent-rgb), 0.55)',
            fontSize: '0.75rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            flexShrink: 0,
            transition: 'color 0.3s ease, gap 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--accent)'
            e.currentTarget.style.gap = '0.8rem'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'rgba(var(--accent-rgb), 0.55)'
            e.currentTarget.style.gap = '0.5rem'
          }}
        >
          View case study
          <span>↗</span>
        </Link>
      </div>
    </motion.div>
  )
}
