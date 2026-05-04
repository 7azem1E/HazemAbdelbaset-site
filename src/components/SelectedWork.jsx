import { Link } from 'react-router-dom'
import { caseStudies } from '../data/case-studies'
import AnimatedTextBlock from './motion/AnimatedTextBlock'
import AnimatedCardGrid from './motion/AnimatedCardGrid'
import AnimatedCard from './motion/AnimatedCard'

export default function SelectedWork({ showViewAll = false }) {
  return (
    <section
      id="work"
      style={{
        padding: '8rem 4rem',
        borderBottom: '1px solid var(--t07)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5rem' }}>
          <AnimatedTextBlock
            style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
          >
            <span style={{ color: 'var(--accent)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>(03)</span>
            <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t18)' }} />
            <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Selected Work</span>
          </AnimatedTextBlock>

          <AnimatedTextBlock
            as="span"
            delay={0.1}
            style={{ color: 'var(--t18)', fontSize: '0.68rem', letterSpacing: '0.25em', display: 'none' }}
            className="md-block"
          >
            {caseStudies.length} Projects
          </AnimatedTextBlock>
        </div>

        {/* Project list */}
        <AnimatedCardGrid>
          {caseStudies.map((project, i) => (
            <AnimatedCard
              key={project.slug}
              style={{
                borderBottom: '1px solid var(--t07)',
                padding: '3.5rem 4rem',
                margin: '0 -4rem',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '2rem',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-hover)' }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5rem', flex: 1 }}>
                <span
                  style={{
                    color: 'rgba(var(--accent-rgb), 0.45)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.25em',
                    fontFamily: 'monospace',
                    paddingTop: '0.7rem',
                    flexShrink: 0,
                  }}
                >
                  {project.index}
                </span>

                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      color: 'var(--text)',
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                      fontSize: 'clamp(1.3rem, 2.8vw, 2.4rem)',
                      margin: 0,
                      lineHeight: 1.1,
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    style={{
                      color: 'var(--t40)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      fontWeight: 400,
                      margin: '0.4rem 0 1rem 0',
                    }}
                  >
                    {project.category} · {project.year}
                  </p>
                  <p
                    style={{
                      color: 'var(--t55)',
                      fontSize: '0.88rem',
                      lineHeight: 1.75,
                      fontWeight: 300,
                      maxWidth: '480px',
                      margin: 0,
                    }}
                  >
                    {project.shortDescription}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          color: 'var(--t28)',
                          fontSize: '0.65rem',
                          border: '1px solid var(--t07)',
                          padding: '0.2rem 0.6rem',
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
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'rgba(var(--accent-rgb), 0.5)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  flexShrink: 0,
                  alignSelf: 'center',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease, gap 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.gap = '0.8rem'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(var(--accent-rgb), 0.5)'
                  e.currentTarget.style.gap = '0.5rem'
                }}
              >
                <span>View case study</span>
                <span style={{ fontSize: '0.9rem' }}>↗</span>
              </Link>
            </AnimatedCard>
          ))}
        </AnimatedCardGrid>

        {/* View all work */}
        {showViewAll && (
          <AnimatedTextBlock
            delay={0.2}
            style={{ marginTop: '4rem', textAlign: 'center' }}
          >
            <Link
              to="/work"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: 'var(--t40)',
                fontSize: '0.72rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                border: '1px solid var(--t10)',
                padding: '0.85rem 2rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text)'
                e.currentTarget.style.borderColor = 'var(--t28)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--t40)'
                e.currentTarget.style.borderColor = 'var(--t10)'
              }}
            >
              View all work
              <span>→</span>
            </Link>
          </AnimatedTextBlock>
        )}
      </div>
    </section>
  )
}
