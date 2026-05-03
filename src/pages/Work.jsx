import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { caseStudies } from '../data/case-studies'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import CaseStudyCard from '../components/CaseStudyCard'

export default function Work() {
  return (
    <PageTransition>
      <PageHero
        label="Portfolio"
        title="Selected work,"
        titleAccent="built around clarity."
        titleAr="مش مجرد شغل شكله حلو. دي مشاريع مبنية على فهم، اتجاه، ونظام."
        subtitle="Each project starts with a brand problem, not an aesthetic brief. The work is proof of the thinking."
      />

      <section style={{ padding: '0 4rem 8rem', borderBottom: '1px solid var(--t07)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {caseStudies.map((project, i) => (
            <CaseStudyCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <section
        style={{
          padding: '6rem 4rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, var(--accent), transparent 65%)',
            opacity: 0.04,
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              color: 'var(--text)',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              textTransform: 'uppercase',
              fontSize: 'clamp(1.8rem, 4vw, 3.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              margin: '0 0 1rem 0',
            }}
          >
            Your brand may not need more posts.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              color: 'var(--accent)',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              textTransform: 'uppercase',
              fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
              margin: '0 0 2.5rem 0',
            }}
          >
            It may need a system.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link
              to="/start-project"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2.5rem',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-text)',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--btn-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--btn-bg)')}
            >
              Start a project ↗
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
