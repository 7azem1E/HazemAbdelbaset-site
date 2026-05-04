import { useState } from 'react'
import { blogPosts, blogCategories } from '../data/blog-posts'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import BlogCard from '../components/BlogCard'
import AnimatedTextBlock from '../components/motion/AnimatedTextBlock'
import AnimatedCardGrid from '../components/motion/AnimatedCardGrid'

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory)

  const featured = blogPosts.find((p) => p.featured)
  const rest = filtered.filter((p) => p.slug !== featured?.slug || activeCategory !== 'All')

  return (
    <PageTransition>
      <PageHero
        label="Blog / Insights"
        title="أفكار عن البراند،"
        titleAccent="السوشيال، والأنظمة البصرية."
        titleAr="كتابات قصيرة عن كيف يظهر البراند، كيف تُبنى الأنظمة البصرية، ولماذا التصميم لا يبدأ من الشكل فقط."
        subtitle="Short, direct writing about visual strategy, brand systems, and what actually makes a brand stronger."
      />

      <section style={{ padding: '5rem 4rem 8rem', borderBottom: '1px solid var(--t07)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Category filter */}
          <AnimatedTextBlock
            delay={0.1}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '4rem' }}
          >
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.6rem 1.25rem',
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 400,
                  border: `1px solid ${activeCategory === cat ? 'var(--accent)' : 'var(--t10)'}`,
                  backgroundColor: activeCategory === cat ? 'rgba(var(--accent-rgb), 0.08)' : 'transparent',
                  color: activeCategory === cat ? 'var(--accent)' : 'var(--t40)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.borderColor = 'var(--t28)'
                    e.currentTarget.style.color = 'var(--t70)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.borderColor = 'var(--t10)'
                    e.currentTarget.style.color = 'var(--t40)'
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </AnimatedTextBlock>

          {/* Featured article */}
          {activeCategory === 'All' && featured && (
            <div style={{ marginBottom: '3rem' }}>
              <p
                style={{
                  color: 'var(--t18)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                Featured
              </p>
              <BlogCard post={featured} index={0} featured />
            </div>
          )}

          {/* Articles grid */}
          {rest.length > 0 ? (
            <>
              {activeCategory === 'All' && (
                <p
                  style={{
                    color: 'var(--t18)',
                    fontSize: '0.62rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    marginBottom: '1.5rem',
                  }}
                >
                  All articles
                </p>
              )}
              <AnimatedCardGrid
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: '2px',
                  backgroundColor: 'var(--grid-gap)',
                }}
              >
                {rest.map((post, i) => (
                  <div key={post.slug} style={{ backgroundColor: 'var(--bg)' }}>
                    <BlogCard post={post} index={activeCategory === 'All' ? i + 1 : i} />
                  </div>
                ))}
              </AnimatedCardGrid>
            </>
          ) : (
            <p style={{ color: 'var(--t28)', fontSize: '0.88rem', textAlign: 'center', padding: '4rem 0' }}>
              No articles in this category yet.
            </p>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
