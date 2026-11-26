import Link from 'next/link';
import Layout from '../../components/Layout';
import { BLOG_ARTICLES, EDITORIAL_AUTHOR, getArticleBySlug } from '../../data/editorial';
import { getToolBySlug, SITE_URL } from '../../lib/seo';

export async function getStaticPaths() {
  const dynamicArticles = BLOG_ARTICLES.filter((a) => !a.explicitPage);
  return {
    paths: dynamicArticles.map((a) => ({ params: { slug: a.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article || article.explicitPage) return { notFound: true };

  const linkedTools = (article.relatedTools || [])
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean);

  return {
    props: {
      article,
      linkedTools,
    },
  };
}

export default function BlogArticlePage({ article, linkedTools }) {
  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 4);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Organization',
      name: EDITORIAL_AUTHOR.name,
      url: EDITORIAL_AUTHOR.url,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Rayix AI',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.svg` },
    },
    datePublished: article.date,
    dateModified: article.updatedDate,
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
  };

  return (
    <Layout
      title={article.title}
      description={article.excerpt}
      keywords={(article.tags || []).join(', ')}
      canonicalPath={`/blog/${article.slug}`}
      ogType="article"
      articleMeta={{ datePublished: article.date, dateModified: article.updatedDate }}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: article.shortTitle || article.title },
      ]}
      structuredData={articleSchema}
    >
      <article>
        <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '48px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
          <div style={{ maxWidth: 820, margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.16)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd', borderRadius: 100, padding: '5px 16px', fontSize: 12, marginBottom: 16 }}>
              {article.image} {article.category} · {article.readTime} read · Updated {article.updatedDate}
            </div>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,44px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12, lineHeight: 1.15 }}>
              {article.title}
            </h1>
            <p style={{ color: '#8b7fa8', fontSize: 16, maxWidth: 620, margin: '0 auto 14px', lineHeight: 1.7 }}>
              {article.excerpt}
            </p>
            <div style={{ fontSize: 12, color: '#a78bfa' }}>
              By <Link href="/about" style={{ color: '#c4b5fd' }}>{EDITORIAL_AUTHOR.name}</Link>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px 80px', display: 'flex', flexDirection: 'column', gap: 32 }}>
          {article.directAnswer && (
            <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.24)', borderRadius: 18, padding: 24 }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 17, fontWeight: 800, color: '#c4b5fd', margin: '0 0 8px' }}>
                Key Takeaway
              </h2>
              <p style={{ color: '#e9e4f5', fontSize: 15, lineHeight: 1.75, margin: 0 }}>{article.directAnswer}</p>
            </section>
          )}

          {(article.sections || []).map((sec) => (
            <section key={sec.heading}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', margin: '0 0 12px' }}>
                {sec.heading}
              </h2>
              {(sec.paragraphs || []).map((p, idx) => (
                <p key={idx} style={{ color: '#c4b5fd', fontSize: 15, lineHeight: 1.8, margin: '0 0 14px' }}>
                  {p}
                </p>
              ))}
              {sec.table && (
                <div className="seo-table-wrap">
                  <table className="seo-table">
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} style={cIdx === 0 ? { color: '#f0ecff', fontWeight: 700 } : undefined}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {linkedTools.length > 0 && (
            <section>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
                Tools Mentioned in This Guide
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
                {linkedTools.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/tool/${t.slug}`}
                    style={{
                      background: '#1a1330',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 14,
                      padding: 14,
                      textDecoration: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, color: '#f0ecff' }}>
                      {t.logo} {t.name}
                    </span>
                    <span style={{ fontSize: 12, color: '#8b7fa8' }}>{t.category} · {t.free ? 'Free tier' : 'Paid'}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {article.sources?.length > 0 && (
            <section style={{ background: '#140e26', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20 }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#f0ecff', margin: '0 0 10px' }}>
                Sources & References
              </h2>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.8 }}>
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa' }}>
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', marginBottom: 12 }}>
              Continue Reading
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
              {relatedArticles.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  style={{
                    background: '#1a1330',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 14,
                    padding: 16,
                    textDecoration: 'none',
                    color: '#c4b5fd',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  {r.image} {r.shortTitle || r.title} →
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </Layout>
  );
}
