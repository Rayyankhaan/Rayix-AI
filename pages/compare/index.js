import Link from 'next/link';
import Layout from '../../components/Layout';
import { COMPARISON_LIST } from '../../data/comparisons';
import { SITE_URL } from '../../lib/seo';

export default function CompareHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Tools Side-by-Side Comparisons',
    description: 'Factual, workflow-based comparisons of top AI chatbots, coding editors, and image generators.',
    url: `${SITE_URL}/compare`,
  };

  return (
    <Layout
      title="Compare AI Tools — Side-by-Side Comparisons | Rayix AI"
      description="Honest, side-by-side comparisons of leading AI tools including ChatGPT vs Claude, ChatGPT vs Gemini, Cursor vs GitHub Copilot, and Midjourney vs FLUX."
      canonicalPath="/compare"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Compare AI Tools' },
      ]}
      structuredData={schema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '48px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,46px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12 }}>
            Compare AI Tools Side-by-Side
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, lineHeight: 1.7, margin: 0 }}>
            Factual breakdowns of pricing, free-plan limits, context length, licensing, and real-world workflows—with official sources cited.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px 80px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 18 }}>
        {COMPARISON_LIST.map((cmp) => (
          <Link
            key={cmp.slug}
            href={`/compare/${cmp.slug}`}
            style={{
              background: '#1a1330',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 18,
              padding: 24,
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase' }}>
              Verified {cmp.lastVerified}
            </div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#f0ecff', margin: 0 }}>
              {cmp.h1}
            </h2>
            <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.65, margin: 0, flex: 1 }}>
              {cmp.subtitle}
            </p>
            <span style={{ color: '#c4b5fd', fontSize: 13, fontWeight: 700 }}>Read Comparison →</span>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
