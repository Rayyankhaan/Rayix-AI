import Link from 'next/link';
import Layout from '../../components/Layout';
import { aiModels } from '../../data/aiModels';
import { MODEL_CATEGORY_PAGES, SITE_URL } from '../../lib/seo';

export async function getStaticPaths() {
  return {
    paths: Object.keys(MODEL_CATEGORY_PAGES).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const cat = MODEL_CATEGORY_PAGES[params.slug];
  if (!cat) return { notFound: true };
  const models = aiModels.filter(cat.filterFn);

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
      models,
    },
  };
}

export default function ModelCategoryPage({ slug, cat, models }) {
  const siblings = Object.values(MODEL_CATEGORY_PAGES).filter((c) => c.slug !== slug);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: cat.h1,
    description: cat.metaDescription,
    url: `${SITE_URL}/models/${slug}`,
  };

  return (
    <Layout
      title={cat.metaTitle}
      description={cat.metaDescription}
      keywords={cat.keywords}
      canonicalPath={`/models/${slug}`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'AI Models', href: '/ai-models' },
        { label: cat.title },
      ]}
      structuredData={schema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '44px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd', borderRadius: 100, padding: '5px 16px', fontSize: 12, marginBottom: 14 }}>
            {models.length} Foundation Models Indexed
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,46px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12, letterSpacing: '-.02em' }}>
            {cat.h1}
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, maxWidth: 640, margin: '0 auto 20px', lineHeight: 1.7 }}>
            {cat.intro}
          </p>
          <Link href="/ai-models" style={{ color: '#c4b5fd', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '8px 16px', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>
            ← All {aiModels.length} Foundation Models
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '36px 24px 80px', display: 'flex', flexDirection: 'column', gap: 36 }}>
        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.24)', borderRadius: 18, padding: 24 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#c4b5fd', margin: '0 0 8px' }}>
            Quick Summary
          </h2>
          <p style={{ color: '#e9e4f5', fontSize: 15, lineHeight: 1.75, margin: 0 }}>{cat.directAnswer}</p>
        </section>

        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            Technical Comparison Table
          </h2>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Maker</th>
                  <th>Type</th>
                  <th>Params</th>
                  <th>Context</th>
                  <th>Weights</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.id}>
                    <td style={{ color: '#f0ecff', fontWeight: 700 }}>{m.name}</td>
                    <td>{m.maker}</td>
                    <td>{m.type}</td>
                    <td>{m.params || 'N/A'}</td>
                    <td>{m.context || 'N/A'}</td>
                    <td>{m.open ? 'Open-Weight' : 'Proprietary'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 18 }}>
            Model Specifications ({models.length})
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 14 }}>
            {models.map((m) => (
              <article key={m.id} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 800, color: '#f0ecff', margin: 0 }}>
                    {m.logo} {m.name}
                  </h3>
                  <span style={{ background: m.open ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.06)', color: m.open ? '#6ee7b7' : '#8b7fa8', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6 }}>
                    {m.open ? 'OPEN' : 'API'}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#a78bfa' }}>
                  {m.maker} · {m.type}{m.released ? ` · ${m.released}` : ''}
                </div>
                <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.6, margin: 0, flex: 1 }}>{m.description}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 6 }}>
                  {m.huggingface && (
                    <a href={m.huggingface} target="_blank" rel="noopener noreferrer" style={{ color: '#fbbf24', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>
                      Hugging Face ↗
                    </a>
                  )}
                  {m.paper && (
                    <a href={m.paper} target="_blank" rel="noopener noreferrer" style={{ color: '#c4b5fd', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>
                      Paper ↗
                    </a>
                  )}
                  {m.apiUrl && (
                    <a href={m.apiUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>
                      API Docs ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {cat.faq.length > 0 && (
          <section>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>Questions & Answers</h2>
            {cat.faq.map((item) => (
              <div key={item.q} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20, marginBottom: 10 }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#f0ecff', margin: '0 0 6px' }}>{item.q}</h3>
                <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{item.a}</p>
              </div>
            ))}
          </section>
        )}

        <section style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {siblings.map((c) => (
            <Link key={c.slug} href={`/models/${c.slug}`} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '9px 14px', color: '#c4b5fd', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              {c.title}
            </Link>
          ))}
        </section>
      </div>
    </Layout>
  );
}
