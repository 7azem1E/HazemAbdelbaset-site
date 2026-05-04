import PageTransition from '../components/PageTransition'
import BriefForm from '../components/BriefForm'
import { CALENDLY_LINK } from '../data/contact-links'
import AnimatedTextBlock from '../components/motion/AnimatedTextBlock'
import AnimatedSection from '../components/motion/AnimatedSection'
import MotionButton from '../components/motion/MotionButton'
import EditorialImage from '../components/motion/EditorialImage'

export default function StartProject() {
  return (
    <PageTransition>
      {/* Page hero */}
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
            background: 'radial-gradient(circle, rgba(var(--accent-rgb), 0.06), transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <AnimatedTextBlock
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}
          >
            <div style={{ width: '30px', height: '1px', backgroundColor: 'var(--accent)' }} />
            <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              Start a Project
            </span>
          </AnimatedTextBlock>

          <AnimatedTextBlock
            as="h1"
            delay={0.1}
            dir="rtl"
            style={{
              fontFamily: "'Cairo', sans-serif",
              color: 'var(--text)',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5.5vw, 4.5rem)',
              lineHeight: 1.3,
              letterSpacing: '-0.02em',
              textAlign: 'right',
              margin: '0 0 1.5rem 0',
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            خلينا نفهم البراند الأول.
          </AnimatedTextBlock>

          <AnimatedTextBlock
            as="p"
            delay={0.25}
            dir="rtl"
            style={{
              fontFamily: "'Cairo', sans-serif",
              color: 'var(--t55)',
              fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
              lineHeight: 1.95,
              textAlign: 'right',
              margin: '0 0 2rem 0',
              maxWidth: '680px',
              marginLeft: 'auto',
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            لو حاسس إن شكل البراند على السوشيال أقل من قيمته، ابدأ من هنا. جاوب على الأسئلة الأساسية، وبعدها نحدد أنسب خطوة.
          </AnimatedTextBlock>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem', marginTop: '3rem' }}>
            <AnimatedSection delay={0.35} style={{ flexShrink: 0, width: '120px' }}>
              <EditorialImage 
                src="/images/hazem-portrait-02.jpg" 
                alt="Hazem Smiling"
                aspectRatio="1/1"
                style={{ borderRadius: '50%' }}
              />
            </AnimatedSection>
            
            <AnimatedTextBlock
              as="p"
              delay={0.4}
              style={{
                color: 'var(--t28)',
                fontSize: '0.82rem',
                lineHeight: 1.7,
                fontWeight: 300,
                borderLeft: '1px solid var(--t10)',
                paddingLeft: '1rem',
                maxWidth: '500px',
                marginTop: '1rem'
              }}
            >
              This is not just a contact form. It helps me understand your brand, the current problem, and what kind of visual system you may need — before we talk.
            </AnimatedTextBlock>
          </div>
        </div>
      </section>

      {/* Form section */}
      <AnimatedSection style={{ padding: '6rem 4rem 8rem', borderBottom: '1px solid var(--t07)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <BriefForm />
        </div>
      </AnimatedSection>

      {/* Meeting section */}
      <AnimatedSection style={{ padding: '6rem 4rem 8rem' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                marginBottom: '2.5rem',
              }}
            >
              <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t10)' }} />
              <span style={{ color: 'var(--t18)', fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                Or
              </span>
              <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--t10)' }} />
            </div>

            <h2
              dir="rtl"
              style={{
                fontFamily: "'Cairo', sans-serif",
                color: 'var(--text)',
                fontWeight: 600,
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                lineHeight: 1.5,
                textAlign: 'center',
                margin: '0 0 1.25rem 0',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              احجز مكالمة قصيرة
            </h2>

            <p
              style={{
                color: 'var(--t40)',
                fontSize: '0.9rem',
                lineHeight: 1.8,
                fontWeight: 300,
                margin: '0 0 2.5rem 0',
              }}
            >
              After submitting the brief, you can book a 20–30 minute call to review your brand needs and define the best next step together.
            </p>

            <MotionButton
              href={CALENDLY_LINK}
              style={{
                padding: '1rem 2.5rem',
                border: '1px solid rgba(var(--accent-rgb), 0.4)',
                color: 'var(--accent)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--btn-bg)'
                e.currentTarget.style.color = 'var(--btn-text)'
                e.currentTarget.style.borderColor = 'var(--btn-bg)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = 'var(--accent)'
                e.currentTarget.style.borderColor = 'rgba(var(--accent-rgb), 0.4)'
              }}
            >
              Book a meeting ↗
            </MotionButton>
            <p style={{ color: 'var(--t18)', fontSize: '0.65rem', marginTop: '1rem', letterSpacing: '0.1em' }}>
              Replace the Calendly link in contact-links.js before publishing.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </PageTransition>
  )
}
