import { useParams, Link } from 'react-router-dom'
import { caseStudies } from '../data/case-studies'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import AnimatedTextBlock from '../components/motion/AnimatedTextBlock'
import AnimatedSection from '../components/motion/AnimatedSection'
import AnimatedCardGrid from '../components/motion/AnimatedCardGrid'
import AnimatedCard from '../components/motion/AnimatedCard'
import MotionButton from '../components/motion/MotionButton'

function NotFound() {
  return (
    <div style={{ padding: '12rem 4rem', textAlign: 'center' }}>
      <p style={{ color: 'var(--t40)', fontSize: '0.88rem' }}>Case study not found.</p>
      <Link to="/work" style={{ color: 'var(--accent)', fontSize: '0.82rem', textDecoration: 'none', letterSpacing: '0.15em' }}>
        ← Back to work
      </Link>
    </div>
  )
}

function PlaceholderVisual({ label, color = 'var(--accent)', height = '400px' }) {
  return (
    <div
      style={{
        width: '100%',
        height,
        backgroundColor: 'var(--surface)',
        border: '1px solid var(--t07)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 30% 50%, ${color}18, transparent 60%)`,
        }}
      />
      <p
        style={{
          color: 'var(--t28)',
          fontSize: '0.65rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {label}
      </p>
    </div>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = caseStudies.find((p) => p.slug === slug)

  if (!project) return <NotFound />

  return (
    <PageTransition>
      {/* Case study hero */}
      <section
        style={{
          padding: 'clamp(7rem, 12vw, 10rem) 4rem clamp(4rem, 6vw, 5rem)',
          borderBottom: '1px solid var(--t07)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '600px',
            height: '600px',
            background: `radial-gradient(circle, ${project.color}18, transparent 60%)`,
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <AnimatedTextBlock style={{ marginBottom: '3rem' }}>
            <Link
              to="/work"
              style={{
                color: 'var(--t40)',
                fontSize: '0.7rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--t40)')}
            >
              ← Work
            </Link>
          </AnimatedTextBlock>

          {/* Meta row */}
          <AnimatedTextBlock
            delay={0.1}
            style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}
          >
            <span style={{ color: project.color, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 500 }}>
              {project.category}
            </span>
            <span style={{ color: 'var(--t18)', fontSize: '0.5rem' }}>◆</span>
            <span style={{ color: 'var(--t28)', fontSize: '0.65rem', letterSpacing: '0.15em' }}>{project.year}</span>
            <span style={{ color: 'var(--t18)', fontSize: '0.5rem' }}>◆</span>
            <span style={{ color: 'var(--t28)', fontSize: '0.65rem', letterSpacing: '0.15em' }}>{project.scope}</span>
          </AnimatedTextBlock>

          {/* Project name */}
          <AnimatedTextBlock
            as="h1"
            delay={0.15}
            style={{
              color: 'var(--text)',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              textTransform: 'uppercase',
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.03em',
              margin: '0 0 2rem 0',
            }}
          >
            {project.name}
          </AnimatedTextBlock>

          {/* Strategic headline */}
          <AnimatedTextBlock
            as="p"
            delay={0.3}
            style={{
              color: 'var(--t70)',
              fontSize: 'clamp(1rem, 1.6vw, 1.3rem)',
              lineHeight: 1.7,
              fontWeight: 300,
              fontStyle: 'italic',
              maxWidth: '620px',
              margin: '0 0 1.5rem 0',
            }}
          >
            "{project.headline}"
          </AnimatedTextBlock>

          {/* Arabic headline */}
          <AnimatedTextBlock
            as="p"
            delay={0.4}
            dir="rtl"
            style={{
              fontFamily: "'Cairo', sans-serif",
              color: 'var(--t40)',
              fontSize: 'clamp(0.95rem, 1.4vw, 1.2rem)',
              lineHeight: 1.85,
              textAlign: 'right',
              maxWidth: '100%',
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            {project.headlineAr}
          </AnimatedTextBlock>
        </div>
      </section>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 4rem' }}>
        {/* Hero visual */}
        <AnimatedSection style={{ margin: '5rem 0' }}>
          <PlaceholderVisual label="Project Hero Visual" color={project.color} height="500px" />
        </AnimatedSection>

        {/* Problem */}
        <section style={{ marginBottom: '5rem', paddingBottom: '5rem', borderBottom: '1px solid var(--t07)' }}>
          <SectionHeader number="01" label="The Problem" />
          <AnimatedTextBlock
            as="p"
            style={{
              color: 'var(--t70)',
              fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
              lineHeight: 1.9,
              fontWeight: 300,
              maxWidth: '680px',
            }}
          >
            {project.problem}
          </AnimatedTextBlock>
        </section>

        {/* Approach */}
        <section style={{ marginBottom: '5rem', paddingBottom: '5rem', borderBottom: '1px solid var(--t07)' }}>
          <SectionHeader number="02" label="The Approach" />
          <AnimatedCardGrid style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {project.approach.map((step, i) => (
              <AnimatedCard
                key={step.step}
                style={{
                  display: 'flex',
                  gap: '2.5rem',
                  padding: '2.5rem 0',
                  borderBottom: i < project.approach.length - 1 ? '1px solid var(--t07)' : 'none',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    color: 'var(--accent-strong)',
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(2rem, 3vw, 2.8rem)',
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                    flexShrink: 0,
                    minWidth: '60px',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3
                    style={{
                      color: 'var(--text)',
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      fontSize: '1rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      margin: '0 0 0.75rem 0',
                    }}
                  >
                    {step.step}
                  </h3>
                  <p
                    style={{
                      color: 'var(--t55)',
                      fontSize: '0.92rem',
                      lineHeight: 1.8,
                      fontWeight: 300,
                      margin: 0,
                    }}
                  >
                    {step.body}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </AnimatedCardGrid>
        </section>

        {/* Visuals */}
        <section style={{ marginBottom: '5rem', paddingBottom: '5rem', borderBottom: '1px solid var(--t07)' }}>
          <SectionHeader number="03" label="Selected Visuals" />
          <AnimatedCardGrid style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <AnimatedCard>
              <PlaceholderVisual label="Visual 01" color={project.color} height="320px" />
            </AnimatedCard>
            <AnimatedCard>
              <PlaceholderVisual label="Visual 02" color={project.color} height="320px" />
            </AnimatedCard>
            <AnimatedCard>
              <PlaceholderVisual label="Visual 03" color={project.color} height="320px" />
            </AnimatedCard>
          </AnimatedCardGrid>
          <AnimatedTextBlock
            as="p"
            style={{
              color: 'var(--t18)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginTop: '1rem',
              textAlign: 'center',
            }}
          >
            Project visuals — replace with actual assets
          </AnimatedTextBlock>
        </section>

        {/* Outcome */}
        <section style={{ marginBottom: '5rem', paddingBottom: '5rem', borderBottom: '1px solid var(--t07)' }}>
          <SectionHeader number="04" label="What Changed" />
          <AnimatedTextBlock
            as="p"
            style={{
              color: 'var(--t70)',
              fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
              lineHeight: 1.9,
              fontWeight: 300,
              maxWidth: '680px',
            }}
          >
            {project.outcome}
          </AnimatedTextBlock>
        </section>

        {/* CTA */}
        <AnimatedSection style={{ padding: '4rem 0 8rem', textAlign: 'center' }}>
          <AnimatedTextBlock
            as="p"
            style={{
              color: 'var(--t55)',
              fontSize: '1rem',
              fontWeight: 300,
              marginBottom: '2rem',
              lineHeight: 1.7,
            }}
          >
            Need your brand to show up with more clarity?
          </AnimatedTextBlock>
          <AnimatedTextBlock delay={0.1}>
            <MotionButton
              to="/start-project"
              style={{
                padding: '1rem 2.5rem',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-text)',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--btn-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--btn-bg)')}
            >
              Start a project ↗
            </MotionButton>
          </AnimatedTextBlock>
        </AnimatedSection>
      </div>
    </PageTransition>
  )
}
