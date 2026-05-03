import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import BriefForm from '../components/BriefForm'
import { CALENDLY_LINK } from '../data/contact-links'
import { fadeUp, viewport } from '../utils/motion'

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
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}
          >
            <div style={{ width: '30px', height: '1px', backgroundColor: 'var(--accent)' }} />
            <span style={{ color: 'var(--t28)', fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              Start a Project
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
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
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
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
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{
              color: 'var(--t28)',
              fontSize: '0.82rem',
              lineHeight: 1.7,
              fontWeight: 300,
              borderLeft: '1px solid var(--t10)',
              paddingLeft: '1rem',
              maxWidth: '500px',
            }}
          >
            This is not just a contact form. It helps me understand your brand, the current problem, and what kind of visual system you may need — before we talk.
          </motion.p>
        </div>
      </section>

      {/* Form section */}
      <section style={{ padding: '6rem 4rem 8rem', borderBottom: '1px solid var(--t07)' }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <BriefForm />
        </motion.div>
      </section>

      {/* Meeting section */}
      <section style={{ padding: '6rem 4rem 8rem' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center' }}
          >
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

            <a
              href={CALENDLY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2.5rem',
                border: '1px solid rgba(var(--accent-rgb), 0.4)',
                color: 'var(--accent)',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                textDecoration: 'none',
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
            </a>
            <p style={{ color: 'var(--t18)', fontSize: '0.65rem', marginTop: '1rem', letterSpacing: '0.1em' }}>
              Replace the Calendly link in contact-links.js before publishing.
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
