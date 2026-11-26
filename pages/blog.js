import Link from 'next/link';
import Layout from '../components/Layout';
import { BLOG_ARTICLES, EDITORIAL_AUTHOR } from '../data/editorial';
import { SITE_URL } from '../lib/seo';

const gradients = {
  Comparison: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  Guides: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  Tutorial: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'Deep Dive': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
};

function getGradient(category) {
  return gradients[category] || 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)';
}

export default function BlogPage() {
  const featured = BLOG_ARTICLES[0];
  const rest = BLOG_ARTICLES.slice(1);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Rayix AI Blog',
    url: `${SITE_URL}/blog`,
    description: 'AI tool guides, model comparisons, open-source breakdowns, and prompt engineering tutorials.',
    publisher: { '@type': 'Organization', name: 'Rayix AI', url: SITE_URL },
    blogPost: BLOG_ARTICLES.map((a) => ({
      '@type': 'BlogPosting',
      headline: a.title,
      url: `${SITE_URL}/blog/${a.slug}`,
      datePublished: a.date,
      dateModified: a.updatedDate || a.date,
      author: { '@type': 'Organization', name: EDITORIAL_AUTHOR.name },
    })),
  };

  return (
    <Layout
      title="AI Blog, Tool Guides & Comparisons | Rayix AI"
      description="Read practical AI tool guides, side-by-side LLM comparisons, open-source model deep dives, and prompt engineering tutorials from the Rayix AI Editorial Team."
      keywords="AI blog, AI tools guides, ChatGPT vs Claude, best AI image generators, open source AI models, prompt engineering guide"
      canonicalPath="/blog"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog' },
      ]}
      structuredData={blogSchema}
    >
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', padding: '56px 24px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 100, padding: '6px 16px', fontSize: 13, color: '#e0d7ff', marginBottom: 20 }}>
          📰 AI Research, Guides & Comparisons
        </div>
        <h1 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,6vw,52px)', fontWeight: 800, color: '#fff', marginBottom: 12, letterSpacing: '-.02em' }}>
          The Rayix AI Blog
        </h1>
        <p style={{ color: '#c4b5fd', fontSize: 17, maxWidth: 540, margin: '0 auto 24px' }}>
          In-depth tool comparisons, open-weight model guides, and structured prompting tutorials.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/best-ai-tools-2027" style={{ background: 'linear-gradient(135deg,#7c3aed,#6366f1)', color: '#fff', textDecoration: 'none', padding: '10px 20px', borderRadius: 12, fontSize: 13, fontWeight: 700 }}>
            2027 AI Tools Hub →
          </Link>
          <Link href="/compare" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', padding: '10px 20px', borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
            Side-by-Side Comparisons
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
        {/* Featured post */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: '#a78bfa', textTransform: 'uppercase', marginBottom: 16 }}>
            Featured Guide
          </div>
          <Link href={`/blog/${featured.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
            <div
              className="grid-featured-post"
              style={{ background: '#1a1330', borderRadius: 24, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', transition: 'box-shadow .3s,transform .3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.35)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
            >
              <div style={{ minHeight: 260, background: getGradient(featured.category), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6.5rem' }} aria-hidden="true">
                {featured.image}
              </div>
              <div style={{ padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                  <span style={{ background: 'rgba(124,58,237,0.2)', color: '#c4b5fd', fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 100 }}>✨ Featured</span>
                  <span style={{ background: 'rgba(255,255,255,0.08)', color: '#d4cfe3', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 100 }}>{featured.category}</span>
                </div>
                <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 24, fontWeight: 800, color: '#f0ecff', marginBottom: 12, lineHeight: 1.3, letterSpacing: '-.01em' }}>
                  {featured.title}
                </h2>
                <p style={{ color: '#a59bbf', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{featured.excerpt}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: '#8b7fa8', flexWrap: 'wrap' }}>
                  <span>{featured.updatedDate || featured.date}</span>
                  <span>·</span>
                  <span>⏱ {featured.readTime} read</span>
                  <span>·</span>
                  <span style={{ color: '#c4b5fd', fontWeight: 600 }}>Read guide →</span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* All posts grid */}
        <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: '#a78bfa', textTransform: 'uppercase', marginBottom: 20 }}>
          All Editorial Articles ({BLOG_ARTICLES.length})
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: 24 }}>
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
              <article
                style={{ background: '#1a1330', borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', height: '100%', display: 'flex', flexDirection: 'column', transition: 'box-shadow .3s,transform .3s' }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ height: 170, background: getGradient(post.category), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4.2rem', flexShrink: 0 }} aria-hidden="true">
                  {post.image}
                </div>

                <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ background: 'rgba(124,58,237,0.16)', color: '#c4b5fd', fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100 }}>{post.category}</span>
                    <span style={{ color: '#8b7fa8', fontSize: 11 }}>⏱ {post.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 16, color: '#f0ecff', lineHeight: 1.4, margin: 0 }}>
                    {post.title}
                  </h3>
                  <p style={{ color: '#a59bbf', fontSize: 13, lineHeight: 1.6, margin: 0, flex: 1 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                    <span style={{ fontSize: 12, color: '#8b7fa8' }}>{post.updatedDate || post.date}</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {(post.tags || []).slice(0, 2).map((tag) => (
                        <span key={tag} style={{ background: 'rgba(255,255,255,0.06)', color: '#c4b5fd', fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 6 }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Bottom 2027 Guide CTA */}
        <div style={{ marginTop: 56, background: 'linear-gradient(135deg,rgba(124,58,237,0.12),rgba(99,102,241,0.08))', border: '1px solid rgba(124,58,237,0.22)', borderRadius: 20, padding: 36, textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 800, fontSize: 22, color: '#f0ecff', marginBottom: 8 }}>Explore the 2027 AI Tools Hub</h3>
          <p style={{ color: '#a59bbf', fontSize: 14, marginBottom: 20 }}>
            Browse our structured 2027 pillar guide and 14 specialized category breakdowns verified against official tool pages.
          </p>
          <Link href="/best-ai-tools-2027" style={{ display: 'inline-block', background: 'linear-gradient(135deg,#7c3aed,#6366f1)', color: '#fff', textDecoration: 'none', padding: '11px 24px', borderRadius: 12, fontSize: 13, fontWeight: 700 }}>
            View 2027 Guide →
          </Link>
        </div>
      </div>
    </Layout>
  );
}
