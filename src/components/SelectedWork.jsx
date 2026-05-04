import { Link } from 'react-router-dom'
import { caseStudies } from '../data/case-studies'
import AnimatedTextBlock from './motion/AnimatedTextBlock'
import AnimatedCardGrid from './motion/AnimatedCardGrid'
import AnimatedCard from './motion/AnimatedCard'
import CaseStudyCard from './CaseStudyCard'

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
            <span style={{ color: 'var(--accent)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>(04)</span>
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
        <AnimatedCardGrid style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {caseStudies.map((project, i) => (
            <CaseStudyCard key={project.slug} project={project} index={i} />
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
