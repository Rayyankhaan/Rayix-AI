import { useEffect } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import ToolCard from '../../components/ToolCard';
import {
  getUniqueTools,
  getToolBySlug,
  getRelatedTools,
  getToolDetailProfile,
  SITE_URL,
  LAST_VERIFIED_DATE,
} from '../../lib/seo';
import { trackEvent } from '../../lib/analytics';

export async function getStaticPaths() {
  const tools = getUniqueTools();
  return {
    paths: tools.map((t) => ({ params: { slug: t.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) return { notFound: true };
  const profile = getToolDetailProfile(tool);
  const related = getRelatedTools(tool, 6);
  return {
    props: {
      tool,
      profile,
      related,
    },
  };
}

export default function ToolDetailPage({ tool, profile, related }) {
  useEffect(() => {
    trackEvent('tool_detail_view', { tool_name: tool.name, category: tool.category });
  }, [tool.name, tool.category]);

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    applicationCategory: tool.category,
    operatingSystem: profile.platforms.join(', '),
    description: tool.description,
    url: tool.url,
    offers: {
      '@type': 'Offer',
      price: tool.free ? '0' : undefined,
      priceCurrency: 'USD',
      availability: 'https://schema.org/OnlineOnly',
    },
  };

  return (
    <Layout
      title={`${tool.name} — Features, Pricing, Alternatives & Review`}
      description={`${tool.name} (${tool.category}): ${tool.description} Check free plan availability, supported platforms, pros & cons, and top alternatives on Rayix AI.`}
      keywords={`${tool.name}, ${tool.name} alternatives, ${tool.name} pricing, ${tool.category} AI tools, ${(tool.tags || []).join(', ')}`}
      canonicalPath={`/tool/${tool.slug}`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'AI Tools', href: '/ai-tools' },
        { label: tool.name },
      ]}
      structuredData={softwareSchema}
    >
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '44px 24px 36px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1020, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, maxWidth: 700 }}>
            <div
              aria-hidden="true"
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: (tool.color || '#6366f1') + '22',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                flexShrink: 0,
              }}
            >
              {tool.logo}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                <span style={{ background: 'rgba(124,58,237,0.18)', color: '#c4b5fd', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                  {tool.category}
                </span>
                <span style={{ background: tool.free ? 'rgba(16,185,129,0.16)' : 'rgba(249,115,22,0.16)', color: tool.free ? '#6ee7b7' : '#fdba74', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                  {tool.free ? '✓ Free Plan Available' : '💳 Paid Plan'}
                </span>
                <span style={{ color: '#8b7fa8', fontSize: 12 }}>Last verified: {profile.lastVerified}</span>
              </div>
              <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,44px)', fontWeight: 800, color: '#f0ecff', margin: '0 0 10px', letterSpacing: '-.02em' }}>
                {tool.name}
              </h1>
              <p style={{ color: '#c4b5fd', fontSize: 16, lineHeight: 1.7, margin: 0 }}>{tool.description}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 210 }}>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('tool_outbound_click', { tool_name: tool.name, category: tool.category, source: 'detail_page' })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                background: 'linear-gradient(135deg,#7c3aed,#6366f1)',
                color: '#fff',
                textDecoration: 'none',
                padding: '13px 22px',
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              Visit Official Website ↗
            </a>
            <Link
              href="/contact"
              style={{
                textAlign: 'center',
                color: '#8b7fa8',
                fontSize: 12,
                textDecoration: 'none',
                padding: '6px 10px',
              }}
            >
              Report outdated pricing or info →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 1020, margin: '0 auto', padding: '40px 24px 80px', display: 'flex', flexDirection: 'column', gap: 36 }}>

        {/* Overview Specs Grid */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#8b7fa8', textTransform: 'uppercase', marginBottom: 6 }}>Official Website</div>
            <a href={tool.url} target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600, wordBreak: 'break-all' }}>
              {tool.url}
            </a>
          </div>
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#8b7fa8', textTransform: 'uppercase', marginBottom: 6 }}>Pricing & Free Plan</div>
            <div style={{ color: '#f0ecff', fontSize: 13, lineHeight: 1.5 }}>{profile.pricingLabel}</div>
          </div>
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#8b7fa8', textTransform: 'uppercase', marginBottom: 6 }}>Supported Platforms</div>
            <div style={{ color: '#f0ecff', fontSize: 13, lineHeight: 1.5 }}>{profile.platforms.join(' · ')}</div>
          </div>
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#8b7fa8', textTransform: 'uppercase', marginBottom: 6 }}>Directory Metadata</div>
            <div style={{ color: '#f0ecff', fontSize: 13 }}>Rating: ⭐ {tool.rating} · Users: {tool.users}</div>
          </div>
        </section>

        {/* Features & Use Cases */}
        <section className="grid-two-col">
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', margin: '0 0 14px' }}>
              Key Features
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#c4b5fd', fontSize: 14, lineHeight: 1.8 }}>
              {profile.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', margin: '0 0 14px' }}>
              Common Use Cases
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#c4b5fd', fontSize: 14, lineHeight: 1.8 }}>
              {profile.useCases.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pros & Cons */}
        <section className="grid-two-col">
          <div style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 18, padding: 24 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#6ee7b7', margin: '0 0 12px' }}>
              Strengths
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#d1fae5', fontSize: 14, lineHeight: 1.8 }}>
              {profile.pros.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.22)', borderRadius: 18, padding: 24 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#fcd34d', margin: '0 0 12px' }}>
              Considerations & Limitations
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#fde68a', fontSize: 14, lineHeight: 1.8 }}>
              {profile.cons.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Q&A */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 16 }}>
            Frequently Asked Questions about {tool.name}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {profile.qa.map((item) => (
              <div key={item.q} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 20 }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#f0ecff', margin: '0 0 8px' }}>{item.q}</h3>
                <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Alternatives & Related Tools */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', margin: 0 }}>
              {tool.name} Alternatives & Related {tool.category} Tools
            </h2>
            <Link href={`/ai-tools?category=${encodeURIComponent(tool.category)}`} style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              Explore all {tool.category} tools →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {related.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>

        {/* Last verified footer bar */}
        <div style={{ fontSize: 12, color: '#8b7fa8', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 18 }}>
          Listing verified by <Link href="/about" style={{ color: '#a78bfa' }}>Rayix AI Editorial Team</Link> · Date: <time dateTime={LAST_VERIFIED_DATE}>{profile.lastVerified}</time> · Source URL: {SITE_URL}/tool/{tool.slug}
        </div>
      </div>
    </Layout>
  );
}
