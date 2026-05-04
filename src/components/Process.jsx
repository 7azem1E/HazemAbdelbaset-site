import AnimatedTextBlock from './motion/AnimatedTextBlock'
import AnimatedCardGrid from './motion/AnimatedCardGrid'
import AnimatedCard from './motion/AnimatedCard'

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
  return (
    <section
      id="process"
      style={{
        padding: '8rem 4rem',
        borderBottom: '1px solid var(--t07)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <AnimatedTextBlock
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}
        >
          <span style={{ color: 'var(--accent)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>(02)</span>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t18)' }} />
          <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>The Method</span>
        </AnimatedTextBlock>

        <AnimatedTextBlock
          as="h2"
          delay={0.1}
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
          My Method
        </AnimatedTextBlock>

        <AnimatedCardGrid
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1px',
            backgroundColor: 'var(--grid-gap)',
          }}
        >
          {steps.map((step, i) => (
            <AnimatedCard
              key={step.number}
              style={{
                backgroundColor: 'var(--bg)',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <AnimatedTextBlock
                as="span"
                delay={i * 0.14 + 0.3} // keeping the extra delay for the number reveal
                style={{
                  color: 'var(--accent-strong)',
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(2.8rem, 4vw, 4rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                  display: 'block',
                }}
              >
                {step.number}
              </AnimatedTextBlock>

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
            </AnimatedCard>
          ))}
        </AnimatedCardGrid>
      </div>
    </section>
  )
}
