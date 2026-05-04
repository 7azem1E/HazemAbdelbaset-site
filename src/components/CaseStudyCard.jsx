import { Link } from 'react-router-dom'
import AnimatedCard from './motion/AnimatedCard'

export default function CaseStudyCard({ project, index = 0 }) {
  return (
    <AnimatedCard
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderTop: '1px solid var(--t07)',
        padding: '3.5rem 0',
        transition: 'background-color 0.3s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-hover)' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}
      >
        {/* Left Column: Index & Name */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span
              style={{
                color: 'rgba(var(--accent-rgb), 0.4)',
                fontSize: '0.68rem',
                letterSpacing: '0.25em',
                fontFamily: 'monospace',
                flexShrink: 0,
              }}
            >
              {project.index}
            </span>
            <span
              style={{
                color: 'var(--t40)',
                fontSize: '0.65rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                fontWeight: 400,
              }}
            >
              {project.category} · {project.year}
            </span>
          </div>

          <h3
            style={{
              color: 'var(--text)',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '-0.025em',
              fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
              margin: '0 0 1rem 0',
              lineHeight: 1.05,
              transition: 'color 0.3s ease',
            }}
          >
            {project.name}
          </h3>

          <p
            style={{
              color: 'var(--accent)',
              fontSize: 'clamp(0.88rem, 1.2vw, 1rem)',
              lineHeight: 1.7,
              fontWeight: 300,
              fontStyle: 'italic',
              margin: '0 0 1.5rem 0',
              maxWidth: '460px',
            }}
          >
            "{project.headline}"
          </p>
        </div>

        {/* Right Column: Problem, System, CTA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span style={{ color: 'var(--t28)', fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
              The Problem
            </span>
            <p
              style={{
                color: 'var(--t70)',
                fontSize: '0.9rem',
                lineHeight: 1.8,
                fontWeight: 300,
                margin: 0,
              }}
            >
              {project.shortDescription || (project.problem && project.problem.substring(0, 120) + '...')}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {project.tags && project.tags.slice(0, 3).map((tag) => (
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

          <Link
            to={`/work/${project.slug}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'rgba(var(--accent-rgb), 0.55)',
              fontSize: '0.75rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              marginTop: '1rem',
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
            Read Strategic Breakdown
            <span>↗</span>
          </Link>
        </div>
      </div>
    </AnimatedCard>
  )
}
