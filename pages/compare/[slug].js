import Link from 'next/link';
import Layout from '../../components/Layout';
import { COMPARISONS, COMPARISON_LIST } from '../../data/comparisons';
import { SITE_URL, LAST_VERIFIED_DATE } from '../../lib/seo';

export async function getStaticPaths() {
  return {
    paths: COMPARISON_LIST.map((c) => ({ params: { slug: c.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const cmp = COMPARISONS[params.slug];
  if (!cmp) return { notFound: true };
  return { props: { cmp } };
}

export default function ComparisonDetailPage({ cmp }) {
  const others = COMPARISON_LIST.filter((c) => c.slug !== cmp.slug);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cmp.title,
    description: cmp.metaDescription,
    author: { '@type': 'Organization', name: 'Rayix AI Editorial Team', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Organization', name: 'Rayix AI', url: SITE_URL },
    datePublished: LAST_VERIFIED_DATE,
    dateModified: LAST_VERIFIED_DATE,
    mainEntityOfPage: `${SITE_URL}/compare/${cmp.slug}`,
  };

  return (
    <Layout
      title={cmp.metaTitle}
      description={cmp.metaDescription}
      canonicalPath={`/compare/${cmp.slug}`}
      ogType="article"
      articleMeta={{ datePublished: LAST_VERIFIED_DATE, dateModified: LAST_VERIFIED_DATE }}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Compare', href: '/compare' },
        { label: cmp.h1 },
      ]}
      structuredData={schema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '44px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', background: 'rgba(124,58,237,0.16)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd', borderRadius: 100, padding: '5px 16px', fontSize: 12, marginBottom: 14 }}>
            Side-by-Side Comparison · Verified {cmp.lastVerified}
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,46px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12 }}>
            {cmp.h1}
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, maxWidth: 620, margin: '0 auto' }}>{cmp.subtitle}</p>
        </div>
      </div>

      <div style={{ maxWidth: 980, margin: '0 auto', padding: '40px 24px 80px', display: 'flex', flexDirection: 'column', gap: 36 }}>
        {/* AEO Direct Answer */}
        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.24)', borderRadius: 18, padding: 24 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#c4b5fd', margin: '0 0 8px' }}>
            What Is the Difference Between {cmp.toolA.name} and {cmp.toolB.name}?
          </h2>
          <p style={{ color: '#e9e4f5', fontSize: 15, lineHeight: 1.75, margin: 0 }}>{cmp.directAnswer}</p>
        </section>

        {/* Matrix */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            Feature-by-Feature Comparison
          </h2>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead>
                <tr>
                  <th>Criterion</th>
                  <th>{cmp.toolA.name}</th>
                  <th>{cmp.toolB.name}</th>
                </tr>
              </thead>
              <tbody>
                {cmp.rows.map((r) => (
                  <tr key={r.criterion}>
                    <td style={{ color: '#f0ecff', fontWeight: 700 }}>{r.criterion}</td>
                    <td>{r.a}</td>
                    <td>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* When to choose each */}
        <section className="grid-two-col">
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 22 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', margin: '0 0 12px' }}>
              Choose {cmp.toolA.name} if…
            </h2>
            <ul style={{ margin: '0 0 16px', paddingLeft: 20, color: '#c4b5fd', fontSize: 14, lineHeight: 1.8 }}>
              {cmp.bestForA.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href={`/tool/${cmp.toolA.slug}`} style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600 }}>Tool Profile →</Link>
              <a href={cmp.toolA.url} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7', fontSize: 13, fontWeight: 600 }}>Official Site ↗</a>
            </div>
          </div>

          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 22 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', margin: '0 0 12px' }}>
              Choose {cmp.toolB.name} if…
            </h2>
            <ul style={{ margin: '0 0 16px', paddingLeft: 20, color: '#c4b5fd', fontSize: 14, lineHeight: 1.8 }}>
              {cmp.bestForB.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href={`/tool/${cmp.toolB.slug}`} style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600 }}>Tool Profile →</Link>
              <a href={cmp.toolB.url} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7', fontSize: 13, fontWeight: 600 }}>Official Site ↗</a>
            </div>
          </div>
        </section>

        {/* Sources */}
        <section style={{ background: '#140e26', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#f0ecff', margin: '0 0 10px' }}>
            Primary Official Sources
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.8 }}>
            {cmp.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa' }}>
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Other comparisons */}
        <section style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {others.map((o) => (
            <Link key={o.slug} href={`/compare/${o.slug}`} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '9px 14px', color: '#c4b5fd', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              {o.h1} →
            </Link>
          ))}
        </section>
      </div>
    </Layout>
  );
}
