import { useState } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import { PROMPT_CATEGORY_PAGES, SITE_URL } from '../../lib/seo';

export async function getStaticPaths() {
  return {
    paths: Object.keys(PROMPT_CATEGORY_PAGES).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const page = PROMPT_CATEGORY_PAGES[params.slug];
  if (!page) return { notFound: true };
  return { props: { slug: params.slug, page } };
}

export default function PromptCategoryPage({ slug, page }) {
  const [copiedIdx, setCopiedIdx] = useState(-1);
  const siblings = Object.values(PROMPT_CATEGORY_PAGES).filter((p) => p.slug !== slug);

  const copyPrompt = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(-1), 2000);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    description: page.metaDescription,
    author: { '@type': 'Organization', name: 'Rayix AI Editorial Team' },
    mainEntityOfPage: `${SITE_URL}/prompts/${slug}`,
  };

  return (
    <Layout
      title={page.metaTitle}
      description={page.metaDescription}
      canonicalPath={`/prompts/${slug}`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Prompt Maker', href: '/prompt-maker' },
        { label: page.title },
      ]}
      structuredData={schema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '44px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,44px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12 }}>
            {page.h1}
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, maxWidth: 600, margin: '0 auto 20px', lineHeight: 1.7 }}>
            {page.intro}
          </p>
          <Link href="/prompt-maker" style={{ display: 'inline-flex', background: 'linear-gradient(135deg,#7c3aed,#6366f1)', color: '#fff', textDecoration: 'none', padding: '10px 22px', borderRadius: 12, fontSize: 13, fontWeight: 700 }}>
            Open Interactive Prompt Maker →
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 920, margin: '0 auto', padding: '40px 24px 80px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.24)', borderRadius: 16, padding: 22 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 800, color: '#c4b5fd', margin: '0 0 8px' }}>
            Recommended Prompt Formula
          </h2>
          <code style={{ color: '#f0ecff', fontSize: 14, lineHeight: 1.7 }}>{page.formula}</code>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', margin: 0 }}>
            Ready-to-Use Prompt Templates
          </h2>
          {page.templates.map((tpl, idx) => (
            <div key={tpl.title} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, color: '#f0ecff', margin: 0 }}>
                  {tpl.title}
                </h3>
                <button
                  type="button"
                  onClick={() => copyPrompt(tpl.prompt, idx)}
                  style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 8, padding: '6px 12px', color: '#c4b5fd', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                >
                  {copiedIdx === idx ? '✓ Copied' : 'Copy Template'}
                </button>
              </div>
              <pre style={{ background: '#0d0a1f', borderRadius: 10, padding: 14, color: '#a78bfa', fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-wrap', margin: 0 }}>
                {tpl.prompt}
              </pre>
            </div>
          ))}
        </section>

        <section style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {siblings.map((p) => (
            <Link key={p.slug} href={`/prompts/${p.slug}`} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '9px 14px', color: '#c4b5fd', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              {p.title}
            </Link>
          ))}
        </section>
      </div>
    </Layout>
  );
}
