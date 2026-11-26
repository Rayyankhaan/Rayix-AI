import Link from 'next/link';
import Layout from '../../components/Layout';
import ToolCard from '../../components/ToolCard';
import { AI_TOOL_CATEGORY_PAGES, getUniqueTools, SITE_URL } from '../../lib/seo';

export async function getStaticPaths() {
  return {
    paths: Object.keys(AI_TOOL_CATEGORY_PAGES).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const cat = AI_TOOL_CATEGORY_PAGES[params.slug];
  if (!cat) return { notFound: true };

  const matching = getUniqueTools()
    .filter(cat.filterFn)
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);

  return {
    props: {
      slug: params.slug,
      cat: {
        slug: cat.slug,
        title: cat.title,
        metaTitle: cat.metaTitle,
        metaDescription: cat.metaDescription,
        h1: cat.h1,
        intro: cat.intro,
        directAnswer: cat.directAnswer,
        keywords: cat.keywords,
        faq: cat.faq || [],
      },
      tools: matching.slice(0, 60),
      totalCount: matching.length,
    },
  };
}

export default function CategoryDirectoryPage({ slug, cat, tools, totalCount }) {
  const otherCategories = Object.values(AI_TOOL_CATEGORY_PAGES).filter((c) => c.slug !== slug);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: cat.h1,
    description: cat.metaDescription,
    url: `${SITE_URL}/ai-tools/${slug}`,
  };

  return (
    <Layout
      title={cat.metaTitle}
      description={cat.metaDescription}
      keywords={cat.keywords}
      canonicalPath={`/ai-tools/${slug}`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'AI Tools', href: '/ai-tools' },
        { label: cat.title },
      ]}
      structuredData={schema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '44px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd', borderRadius: 100, padding: '5px 16px', fontSize: 12, marginBottom: 14 }}>
            {totalCount} Verified Tools Tracked
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,46px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12, letterSpacing: '-.02em' }}>
            {cat.h1}
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, maxWidth: 640, margin: '0 auto 20px', lineHeight: 1.7 }}>
            {cat.intro}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/ai-tools" style={{ color: '#c4b5fd', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '8px 16px', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>
              Full Interactive Filter →
            </Link>
            <Link href="/best-ai-tools-2027" style={{ color: '#fff', background: 'linear-gradient(135deg,#7c3aed,#6366f1)', borderRadius: 10, padding: '8px 16px', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>
              2027 AI Tools Guide
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '36px 24px 80px', display: 'flex', flexDirection: 'column', gap: 36 }}>
        {/* Direct AEO Answer */}
        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.24)', borderRadius: 18, padding: 24 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#c4b5fd', margin: '0 0 8px' }}>
            Overview & Quick Answer
          </h2>
          <p style={{ color: '#e9e4f5', fontSize: 15, lineHeight: 1.75, margin: 0 }}>{cat.directAnswer}</p>
        </section>

        {/* Top 8 Quick Comparison Table */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            Top {cat.title} Comparison
          </h2>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Category</th>
                  <th>Pricing</th>
                  <th>Summary</th>
                </tr>
              </thead>
              <tbody>
                {tools.slice(0, 8).map((t) => (
                  <tr key={t.slug}>
                    <td>
                      <Link href={`/tool/${t.slug}`} style={{ color: '#f0ecff', fontWeight: 700, textDecoration: 'none' }}>
                        {t.name}
                      </Link>
                    </td>
                    <td>{t.category}</td>
                    <td>{t.free ? 'Free tier available' : 'Paid'}</td>
                    <td>{t.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tools Grid */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 18 }}>
            Curated {cat.title} ({tools.length}{totalCount > tools.length ? ` of ${totalCount}` : ''})
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 16 }}>
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* FAQs */}
        {cat.faq.length > 0 && (
          <section>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
              Common Questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cat.faq.map((item) => (
                <div key={item.q} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20 }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#f0ecff', margin: '0 0 8px' }}>{item.q}</h3>
                  <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Sibling Category Hubs */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            Explore Other AI Tool Categories
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {otherCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/ai-tools/${c.slug}`}
                style={{
                  background: '#1a1330',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '9px 14px',
                  color: '#c4b5fd',
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {c.title}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
