import Link from 'next/link';
import Layout from '../components/Layout';
import { getUniqueTools, SITE_URL, LAST_VERIFIED_LABEL } from '../lib/seo';
import { aiModels } from '../data/aiModels';
import { categories } from '../data/aiTools';
import { HUB_2027_META } from '../data/hub2027';

export default function AboutPage() {
  const uniqueToolsCount = getUniqueTools().length;

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Rayix AI & Editorial Methodology',
    description:
      'Learn how Rayix AI evaluates AI tools, verifies pricing and free-tier availability, updates its directory, and accepts community corrections.',
    url: `${SITE_URL}/about`,
  };

  return (
    <Layout
      title="About Rayix AI — Editorial Methodology & Verification Standards"
      description="What Rayix AI is, who it serves, how AI tools and models are evaluated, how pricing is verified, and how to submit corrections."
      canonicalPath="/about"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'About & Methodology' },
      ]}
      structuredData={aboutSchema}
    >
      <div style={{ background: 'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding: '52px 24px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', background: 'rgba(124,58,237,0.16)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd', borderRadius: 100, padding: '5px 16px', fontSize: 12, marginBottom: 16 }}>
            Brand Identity & Transparency · Verified {LAST_VERIFIED_LABEL}
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px,5vw,48px)', fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            About Rayix AI
          </h1>
          <p style={{ color: '#8b7fa8', fontSize: 16, lineHeight: 1.7, margin: 0 }}>
            An independent, free-forever directory of {uniqueToolsCount}+ unique AI tools across {categories.length - 1} categories, {aiModels.length} foundation models, structured prompt builders, and browser developer utilities.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 920, margin: '0 auto', padding: '44px 24px 80px', display: 'flex', flexDirection: 'column', gap: 36 }}>
        <section style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 26 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', margin: '0 0 12px' }}>
            What Rayix AI Is & Who It Serves
          </h2>
          <p style={{ color: '#c4b5fd', fontSize: 15, lineHeight: 1.8, margin: '0 0 12px' }}>
            Rayix AI helps developers, college students, researchers, creators, and small business teams discover, compare, and apply practical AI tools without mandatory signups or paywalls.
          </p>
          <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.8, margin: 0 }}>
            Unlike directories that bury free-plan limits or push hype around unverified launches, Rayix AI separates shipping tools from announced previews, surfaces open-weight alternatives alongside proprietary apps, and provides free browser-side utilities directly on the site.
          </p>
        </section>

        <section>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: '#f0ecff', marginBottom: 14 }}>
            How We Evaluate AI Tools (8 Criteria)
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
            {HUB_2027_META.evaluationCriteria.map((c, idx) => (
              <div key={c.name} style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 18 }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, color: '#a78bfa', marginBottom: 6 }}>
                  {idx + 1}. {c.name}
                </div>
                <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid-two-col">
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', margin: '0 0 10px' }}>
              How Pricing Is Verified
            </h2>
            <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.75, margin: 0 }}>
              Free-tier availability and commercial pricing notes are checked directly against each vendor’s official pricing page and documentation. When vendors adjust free quotas or credit models, listings are tagged with their latest verification date.
            </p>
          </div>
          <div style={{ background: '#1a1330', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#f0ecff', margin: '0 0 10px' }}>
              Update Cadence & Corrections
            </h2>
            <p style={{ color: '#8b7fa8', fontSize: 14, lineHeight: 1.75, margin: '0 0 12px' }}>
              Core guides, comparisons, and the 2027 AI Tools Hub undergo rolling monthly reviews, with new tool submissions and corrections processed weekly.
            </p>
            <Link href="/contact" style={{ color: '#a78bfa', fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>
              Submit a correction or new tool →
            </Link>
          </div>
        </section>

        <section style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.22)', borderRadius: 18, padding: 24 }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 800, color: '#c4b5fd', margin: '0 0 10px' }}>
            Explore Rayix AI Resources
          </h2>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/best-ai-tools-2027" style={{ color: '#f0ecff', fontSize: 13, fontWeight: 600 }}>Best AI Tools in 2027 →</Link>
            <Link href="/ai-tools" style={{ color: '#f0ecff', fontSize: 13, fontWeight: 600 }}>Full AI Tools Directory →</Link>
            <Link href="/ai-models" style={{ color: '#f0ecff', fontSize: 13, fontWeight: 600 }}>Foundation Models Database →</Link>
            <Link href="/compare" style={{ color: '#f0ecff', fontSize: 13, fontWeight: 600 }}>Side-by-Side Comparisons →</Link>
            <Link href="/llms.txt" style={{ color: '#f0ecff', fontSize: 13, fontWeight: 600 }}>llms.txt Index →</Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
