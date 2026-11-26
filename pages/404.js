import Link from 'next/link';
import Layout from '../components/Layout';

export default function Custom404() {
  return (
    <Layout
      title="Page Not Found (404) — Rayix AI"
      description="The page you requested could not be found. Browse the Rayix AI directory, 2027 AI tools hub, models database, or prompt maker."
      noindex={true}
    >
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '80px 24px 100px', textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(32px,6vw,52px)', fontWeight: 800, color: '#f0ecff', marginBottom: 12 }}>
          404 — Page Not Found
        </h1>
        <p style={{ color: '#8b7fa8', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
          The page you are looking for may have moved or does not exist. Explore our verified AI directories and guides below.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{ background: 'linear-gradient(135deg,#7c3aed,#6366f1)', color: '#fff', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 14, fontWeight: 700 }}>
            Back to Home
          </Link>
          <Link href="/best-ai-tools-2027" style={{ background: 'rgba(255,255,255,0.06)', color: '#f0ecff', border: '1px solid rgba(255,255,255,0.12)', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 14, fontWeight: 600 }}>
            2027 AI Tools Guide
          </Link>
          <Link href="/ai-tools" style={{ background: 'rgba(255,255,255,0.06)', color: '#f0ecff', border: '1px solid rgba(255,255,255,0.12)', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 14, fontWeight: 600 }}>
            Browse AI Tools
          </Link>
        </div>
      </div>
    </Layout>
  );
}
