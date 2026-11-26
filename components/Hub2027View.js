import Link from 'next/link';
import Layout from './Layout';
import { HUB_2027_META, HUB_2027_PAGES, VERIFIED_2027_TOOLS } from '../data/hub2027';
import { SITE_URL, LAST_VERIFIED_DATE, slugify } from '../lib/seo';

export function Tool2027Card({ tool }) {
  return (
    <article
      style={{
        background: '#1a1330',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: '#f0ecff', margin: 0 }}>
              <Link href={`/tool/${tool.slug}`} style={{ color: '#f0ecff', textDecoration: 'none' }}>
                {tool.name}
              </Link>
            </h3>
            <span
              style={{
                background: 'rgba(16,185,129,0.14)',
                color: '#6ee7b7',
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 999,
              }}
            >
              {tool.availability}
            </span>
            <span
              style={{
                background: 'rgba(124,58,237,0.16)',
                color: '#c4b5fd',
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 999,
              }}
            >
              {tool.freeOrPaid}
            </span>
          </div>
          <div style={{ fontSize: 12, color: '#8b7fa8' }}>
            Category: <strong style={{ color: '#c4b5fd' }}>{tool.category}</strong> · Last verified: {tool.lastVerified}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link
            href={`/tool/${tool.slug}`}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#c4b5fd',
              fontSize: 12,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Tool Profile
          </Link>
          <a
            href={tool.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              background: 'linear-gradient(135deg,#7c3aed,#6366f1)',
              color: '#fff',
              fontSize: 12,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Official Site ↗
          </a>
        </div>
      </div>

      <p style={{ color: '#d8d0ec', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{tool.whatItDoes}</p>

      <div className="grid-two-col" style={{ fontSize: 13 }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', marginBottom: 4 }}>Best Use Case</div>
          <div style={{ color: '#c4b5fd', lineHeight: 1.6 }}>{tool.bestUseCase}</div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', marginBottom: 4 }}>Verified Pricing & Free Plan</div>
          <div style={{ color: '#c4b5fd', lineHeight: 1.6 }}>{tool.verifiedPricing}</div>
        </div>
      </div>

      <div className="grid-two-col" style={{ fontSize: 13 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#8b7fa8', textTransform: 'uppercase', marginBottom: 6 }}>Key Features</div>
          <ul style={{ margin: 0, paddingLeft: 18, color: '#c4b5fd', lineHeight: 1.7 }}>
            {tool.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', marginBottom: 6 }}>Limitations</div>
          <p style={{ color: '#8b7fa8', margin: '0 0 10px', lineHeight: 1.6 }}>{tool.limitations}</p>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#8b7fa8', textTransform: 'uppercase', marginBottom: 4 }}>Platforms</div>
          <div style={{ color: '#c4b5fd', fontSize: 12 }}>{tool.platforms.join(' · ')}</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 12 }}>
        <span style={{ color: '#8b7fa8', fontWeight: 600 }}>Alternatives:</span>
        {tool.alternatives.map((alt) => (
          <Link
            key={alt}
            href={`/tool/${slugify(alt)}`}
            style={{
              color: '#a78bfa',
              background: 'rgba(124,58,237,0.1)',
              padding: '3px 10px',
              borderRadius: 999,
              textDecoration: 'none',
            }}
          >
            {alt}
          </Link>
        ))}
      </div>
    </article>
  );
}

export default function Hub2027View({ slug }) {
  const page = HUB_2027_PAGES[slug];
  if (!page) return null;

  const tools = VERIFIED_2027_TOOLS.filter((t) => t.tags.includes(page.filterTag));
  const siblingPages = Object.values(HUB_2027_PAGES).filter((p) => p.slug !== slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    description: page.metaDescription,
    author: { '@type': 'Organization', name: 'Rayix AI Editorial Team', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Organization', name: 'Rayix AI', url: SITE_URL },
    datePublished: LAST_VERIFIED_DATE,
    dateModified: LAST_VERIFIED_DATE,
    mainEntityOfPage: `${SITE_URL}/${page.slug}`,
  };

  return (
    <Layout
      title={page.metaTitle}
      description={page.metaDescription}
      canonicalPath={`/${page.slug}`}
      ogType="article"
      articleMeta={{ datePublished: LAST_VERIFIED_DATE, dateModified: LAST_VERIFIED_DATE }}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Best AI Tools 2027', href: '/best-ai-tools-2027' },
        { label: page.h1 },
      ]}
      structuredData={articleSchema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '44px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.16)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd', borderRadius: 100, padding: '5px 16px', fontSize: 12, marginBottom: 16 }}>
            2027 AI Guide · Verified {HUB_2027_META.lastVerified}
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,48px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12, letterSpacing: '-.02em' }}>
            {page.h1}
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, maxWidth: 660, margin: '0 auto 20px', lineHeight: 1.7 }}>
            {page.subtitle}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/best-ai-tools-2027" style={{ color: '#c4b5fd', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '8px 16px', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>
              ← 2027 Pillar Hub
            </Link>
            <Link href={page.hubLink} style={{ color: '#fff', background: 'linear-gradient(135deg,#7c3aed,#6366f1)', borderRadius: 10, padding: '8px 16px', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>
              Browse Full Category Directory →
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '40px 24px 80px', display: 'flex', flexDirection: 'column', gap: 36 }}>
        {/* AEO Direct Answer */}
        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.25)', borderRadius: 18, padding: 24 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 17, fontWeight: 800, color: '#c4b5fd', margin: '0 0 10px' }}>
            Quick Answer
          </h2>
          <p style={{ color: '#e9e4f5', fontSize: 15, lineHeight: 1.75, margin: 0 }}>{page.directAnswer}</p>
        </section>

        {/* Comparison Table */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 16 }}>
            Side-by-Side Comparison
          </h2>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Status</th>
                  <th>Pricing Model</th>
                  <th>Best Use Case</th>
                  <th>Platforms</th>
                </tr>
              </thead>
              <tbody>
                {tools.map((t) => (
                  <tr key={t.slug}>
                    <td>
                      <Link href={`/tool/${t.slug}`} style={{ color: '#f0ecff', fontWeight: 700, textDecoration: 'none' }}>
                        {t.name}
                      </Link>
                    </td>
                    <td>{t.availability}</td>
                    <td>{t.freeOrPaid}</td>
                    <td>{t.bestUseCase}</td>
                    <td>{t.platforms.slice(0, 3).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Verified Tool Reviews */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 18 }}>
            Verified Tool Breakdowns ({tools.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {tools.map((t) => (
              <Tool2027Card key={t.slug} tool={t} />
            ))}
          </div>
        </section>

        {/* Questions & Answers */}
        {page.faqs?.length > 0 && (
          <section>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 16 }}>
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {page.faqs.map((item) => (
                <div key={item.q} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20 }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#f0ecff', margin: '0 0 8px' }}>{item.q}</h3>
                  <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Editorial Verification Note */}
        <section style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.22)', borderRadius: 16, padding: 20 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#6ee7b7', margin: '0 0 8px' }}>
            Editorial Verification Policy
          </h2>
          <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.7, margin: 0 }}>
            Every product listed above is an actively available tool verified against its official website on {HUB_2027_META.lastVerified}. We separate confirmed releases from unverified announcements. See our{' '}
            <Link href="/about" style={{ color: '#a78bfa' }}>methodology</Link> or{' '}
            <Link href="/contact" style={{ color: '#a78bfa' }}>submit a pricing correction</Link>.
          </p>
        </section>

        {/* Related 2027 Guides */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            More 2027 AI Tool Guides
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {siblingPages.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                style={{
                  background: '#1a1330',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 12,
                  padding: '12px 14px',
                  color: '#c4b5fd',
                  fontSize: 13,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {p.h1} →
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
