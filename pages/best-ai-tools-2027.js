import Link from 'next/link';
import Layout from '../components/Layout';
import { Tool2027Card } from '../components/Hub2027View';
import { HUB_2027_META, HUB_2027_PAGES, VERIFIED_2027_TOOLS } from '../data/hub2027';
import { aiTools } from '../data/aiTools';
import { SITE_URL, LAST_VERIFIED_DATE } from '../lib/seo';

export default function BestAITools2027Pillar() {
  const categories = [...new Set(VERIFIED_2027_TOOLS.map((t) => t.category))];
  const supportingGuides = Object.values(HUB_2027_PAGES);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best AI Tools in 2027 – 100+ Free & Paid AI Tools Compared',
    description: HUB_2027_META.description,
    author: { '@type': 'Organization', name: 'Rayix AI Editorial Team', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Organization', name: 'Rayix AI', url: SITE_URL },
    datePublished: LAST_VERIFIED_DATE,
    dateModified: LAST_VERIFIED_DATE,
    mainEntityOfPage: `${SITE_URL}/best-ai-tools-2027`,
  };

  return (
    <Layout
      title={HUB_2027_META.title}
      description={HUB_2027_META.description}
      keywords="Best AI Tools in 2027, best free AI tools in 2027, top AI tools 2027, new AI tools 2027, best AI websites 2027, best AI apps 2027, best AI software 2027, best AI tools without signup 2027, best AI tools for students 2027, best AI tools for developers 2027, best AI tools for business 2027"
      canonicalPath="/best-ai-tools-2027"
      ogType="article"
      articleMeta={{ datePublished: LAST_VERIFIED_DATE, dateModified: LAST_VERIFIED_DATE }}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Best AI Tools in 2027' },
      ]}
      structuredData={schema}
    >
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '52px 24px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 920, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.16)', border: '1px solid rgba(124,58,237,0.32)', color: '#c4b5fd', borderRadius: 100, padding: '6px 16px', fontSize: 12, marginBottom: 18 }}>
            2027 AI Tools Hub · Last Verified {HUB_2027_META.lastVerified} · {aiTools.length}+ Tools Tracked
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(30px,5.5vw,54px)', fontWeight: 800, color: '#f0ecff', marginBottom: 14, letterSpacing: '-.03em', lineHeight: 1.08 }}>
            Best AI Tools in 2027
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 17, maxWidth: 680, margin: '0 auto 28px', lineHeight: 1.7 }}>
            Independent guide to the most useful free and paid AI chatbots, coding agents, image & video generators, research assistants, and open-weight models—verified against official documentation.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/ai-tools" style={{ background: 'linear-gradient(135deg,#7c3aed,#6366f1)', color: '#fff', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 14, fontWeight: 700 }}>
              Explore Full {aiTools.length}+ Directory →
            </Link>
            <Link href="/compare" style={{ background: 'rgba(255,255,255,0.07)', color: '#f0ecff', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 14, fontWeight: 600, border: '1px solid rgba(255,255,255,0.12)' }}>
              Side-by-Side Comparisons
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '44px 24px 84px', display: 'flex', flexDirection: 'column', gap: 48 }}>

        {/* AEO Direct Answer */}
        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.25)', borderRadius: 20, padding: 28 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: '#c4b5fd', margin: '0 0 10px' }}>
            What Are the Best AI Tools in 2027?
          </h2>
          <p style={{ color: '#e9e4f5', fontSize: 15, lineHeight: 1.8, margin: 0 }}>
            Heading into 2027, the highest-utility AI tools are specialized by workflow: <strong>ChatGPT</strong>, <strong>Claude</strong>, and <strong>Gemini</strong> lead general reasoning and writing; <strong>Cursor</strong>, <strong>GitHub Copilot</strong>, <strong>Windsurf</strong>, and <strong>Claude Code</strong> lead software engineering; <strong>Perplexity AI</strong>, <strong>NotebookLM</strong>, and <strong>Consensus</strong> lead cited research; <strong>Midjourney</strong>, <strong>FLUX.1</strong>, and <strong>Ideogram</strong> lead image generation; <strong>Runway Gen-3</strong>, <strong>Sora</strong>, and <strong>Kling AI</strong> lead generative video; and <strong>DeepSeek R1</strong>, <strong>Llama 3</strong>, and <strong>Qwen 2.5</strong> anchor private open-weight deployments.
          </p>
        </section>

        {/* 14 Supporting Category Guides Navigation Grid */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, color: '#f0ecff', marginBottom: 8 }}>
            Browse 2027 AI Tool Guides by Category
          </h2>
          <p style={{ color: '#8b7fa8', fontSize: 14, marginBottom: 20 }}>
            Jump into dedicated, deeply verified guides tailored to your role and budget.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
            {supportingGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/${g.slug}`}
                style={{
                  background: '#1a1330',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 14,
                  padding: '16px 18px',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, color: '#f0ecff' }}>{g.h1}</span>
                <span style={{ fontSize: 12, color: '#8b7fa8', lineHeight: 1.5 }}>{g.subtitle}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Master Comparison Table */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, color: '#f0ecff', marginBottom: 16 }}>
            Verified 2027 AI Tools Comparison Matrix
          </h2>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Category</th>
                  <th>Availability</th>
                  <th>Free / Paid</th>
                  <th>Best Use Case</th>
                  <th>Verified</th>
                </tr>
              </thead>
              <tbody>
                {VERIFIED_2027_TOOLS.map((t) => (
                  <tr key={t.slug}>
                    <td>
                      <Link href={`/tool/${t.slug}`} style={{ color: '#f0ecff', fontWeight: 700, textDecoration: 'none' }}>
                        {t.name}
                      </Link>
                    </td>
                    <td>{t.category}</td>
                    <td>{t.availability}</td>
                    <td>{t.freeOrPaid}</td>
                    <td>{t.bestUseCase}</td>
                    <td>{t.lastVerified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tools Organized by Category */}
        {categories.map((cat) => {
          const catTools = VERIFIED_2027_TOOLS.filter((t) => t.category === cat);
          return (
            <section key={cat}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, color: '#f0ecff', marginBottom: 16 }}>
                {cat}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {catTools.map((t) => (
                  <Tool2027Card key={t.slug} tool={t} />
                ))}
              </div>
            </section>
          );
        })}

        {/* 2027 Trend Coverage */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, color: '#f0ecff', marginBottom: 8 }}>
            Key AI Trends Shaping 2027
          </h2>
          <p style={{ color: '#8b7fa8', fontSize: 14, marginBottom: 20 }}>
            Based strictly on shipping capabilities and active engineering adoption—never speculative hype.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
            {HUB_2027_META.trends2027.map((trend) => (
              <Link
                key={trend.title}
                href={trend.slug}
                style={{
                  background: '#1a1330',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: 20,
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: '#c4b5fd', margin: 0 }}>
                  {trend.title} →
                </h3>
                <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{trend.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 8-Criteria Evaluation Rubric */}
        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, color: '#f0ecff', marginBottom: 16 }}>
            How Rayix AI Evaluates Every Tool
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
            {HUB_2027_META.evaluationCriteria.map((c, idx) => (
              <div key={c.name} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 18 }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 14, color: '#a78bfa', marginBottom: 6 }}>
                  {idx + 1}. {c.name}
                </div>
                <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Update System & Changelog */}
        <section style={{ background: '#140e26', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 24 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 19, fontWeight: 800, color: '#f0ecff', margin: '0 0 12px' }}>
            2027 Editorial Update Log & Standards
          </h2>
          <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>
            Review cycle: <strong style={{ color: '#c4b5fd' }}>{HUB_2027_META.nextReviewCycle}</strong>. We distinguish confirmed, shipping software from announced previews and verify pricing directly with vendor documentation.
          </p>
          <ul style={{ margin: '0 0 16px', paddingLeft: 20, color: '#c4b5fd', fontSize: 13, lineHeight: 1.8 }}>
            {HUB_2027_META.changelog.map((item, i) => (
              <li key={i}>
                <strong>{item.date}:</strong> {item.note}
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/about" style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600 }}>Read Full Editorial Methodology →</Link>
            <Link href="/contact" style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600 }}>Report Pricing Change or New Tool →</Link>
            <Link href="/tutorials" style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600 }}>Watch AI Tutorials →</Link>
          </div>
        </section>

      </div>
    </Layout>
  );
}
