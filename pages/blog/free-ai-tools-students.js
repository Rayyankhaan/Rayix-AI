import Layout from '../../components/Layout';
import Link from 'next/link';
import { getUniqueTools, slugify, SITE_URL, LAST_VERIFIED_DATE, LAST_VERIFIED_LABEL } from '../../lib/seo';
import { EDITORIAL_AUTHOR } from '../../data/editorial';

const tools = [
  { name:'ChatGPT', use:'Homework explanations, outlining, study Q&A', free:true, logo:'💬' },
  { name:'Claude', use:'Reading long PDFs, structured analysis, clear writing', free:true, logo:'🧠' },
  { name:'Wolfram Alpha', use:'Step-by-step math, physics, and symbolic verification', free:true, logo:'🐺' },
  { name:'Photomath', use:'Step-by-step math problem breakdowns', free:true, logo:'📸' },
  { name:'Grammarly', use:'Grammar, spelling, clarity, and tone proofreading', free:true, logo:'✅' },
  { name:'Quizlet AI', use:'Active-recall flashcards, study guides, practice quizzes', free:true, logo:'📋' },
  { name:'NotebookLM', use:'Source-grounded Q&A and summaries strictly from your notes & PDFs', free:true, logo:'📓' },
  { name:'Perplexity AI', use:'Web research with clickable source citations', free:true, logo:'🔍' },
  { name:'Consensus', use:'Find peer-reviewed scientific evidence for papers', free:true, logo:'🤝' },
  { name:'Jenni AI', use:'Academic writing assistant with inline citation formatting', free:true, logo:'📚' },
];

export default function FreeAIToolsStudents() {
  const uniqueTools = getUniqueTools();
  const slugSet = new Set(uniqueTools.map((u) => u.slug));

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '25 Best Free AI Tools for Students in 2026',
    description: 'The best free AI tools for students across research, citations, math explanations, flashcards, and studying.',
    author: { '@type': 'Organization', name: EDITORIAL_AUTHOR.name, url: EDITORIAL_AUTHOR.url },
    publisher: { '@type': 'Organization', name: 'Rayix AI', url: SITE_URL },
    datePublished: '2026-02-15',
    dateModified: LAST_VERIFIED_DATE,
    mainEntityOfPage: `${SITE_URL}/blog/free-ai-tools-students`,
  };

  return (
    <Layout
      title="25 Best Free AI Tools for Students in 2026"
      description="The best free AI tools every student should know in 2026. AI tools for homework, cited research, writing, math, and studying — with free starter tiers."
      keywords="free AI tools for students, AI tools for studying, AI homework help, NotebookLM students, best AI tools education"
      canonicalPath="/blog/free-ai-tools-students"
      ogType="article"
      articleMeta={{ datePublished: '2026-02-15', dateModified: LAST_VERIFIED_DATE }}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Free AI Tools for Students' },
      ]}
      structuredData={schema}
    >
      <div style={{ background:'linear-gradient(135deg,#0f0c29,#1a0f3a)', padding:'56px 24px 40px', textAlign:'center', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(16,185,129,0.12)', border:'1px solid rgba(16,185,129,0.25)', color:'#6ee7b7', borderRadius:100, padding:'5px 14px', fontSize:12, marginBottom:14 }}>
          Verified {LAST_VERIFIED_LABEL} · Education Guide
        </div>
        <h1 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(26px,5vw,44px)', fontWeight:800, color:'#f0ecff', marginBottom:12, letterSpacing:'-.02em' }}>
          25 Best Free AI Tools for Students in 2026
        </h1>
        <p style={{ color:'#8b7fa8', fontSize:15, maxWidth:540, margin:'0 auto' }}>
          Free AI tools that help you study smarter, verify citations, and master tough coursework without upfront subscriptions.
        </p>
      </div>

      <div style={{ maxWidth:760, margin:'0 auto', padding:'48px 24px 80px' }}>
        <div style={{ background:'rgba(16,185,129,0.08)', border:'1px solid rgba(16,185,129,0.2)', borderRadius:16, padding:'20px 24px', marginBottom:36 }}>
          <h2 style={{ color:'#6ee7b7', fontWeight:700, fontSize:16, margin:'0 0 8px' }}>What is the best free AI tool for students?</h2>
          <p style={{ color:'#d4cfe3', fontSize:14, margin:0, lineHeight:1.7 }}>
            <strong>Google NotebookLM</strong> is one of the strongest free study companions because it answers questions strictly from the lecture slides, textbooks, and PDFs you upload. Pair it with <strong>Perplexity AI</strong> for cited web sources and <strong>Wolfram Alpha</strong> for step-by-step STEM verification.
          </p>
        </div>

        <h2 style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:20, color:'#f0ecff', marginBottom:20 }}>Top 10 Free-Tier AI Tools for Students</h2>

        <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:40 }}>
          {tools.map((t, i) => {
            const candidateSlug = slugify(t.name);
            const hasProfile = slugSet.has(candidateSlug);
            return (
              <div key={i} style={{ background:'#1a1330', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'16px 20px', display:'flex', alignItems:'center', gap:14 }}>
                <span style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:16, color:'#7c3aed', minWidth:28, textAlign:'center' }}>#{i+1}</span>
                <span style={{ fontSize:24 }}>{t.logo}</span>
                <div style={{ flex:1 }}>
                  {hasProfile ? (
                    <Link href={`/tool/${candidateSlug}`} style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:14, color:'#f0ecff', marginBottom:3, display:'inline-block', textDecoration:'none' }}>
                      {t.name} →
                    </Link>
                  ) : (
                    <div style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:14, color:'#f0ecff', marginBottom:3 }}>{t.name}</div>
                  )}
                  <div style={{ color:'#8b7fa8', fontSize:12 }}>{t.use}</div>
                </div>
                <span style={{ color:'#10b981', fontSize:11, fontWeight:700, background:'rgba(16,185,129,0.1)', padding:'3px 8px', borderRadius:6, flexShrink:0 }}>FREE TIER</span>
              </div>
            );
          })}
        </div>

        <div style={{ background:'#1a1330', border:'1px solid rgba(255,255,255,0.07)', borderRadius:20, padding:'28px', textAlign:'center' }}>
          <h3 style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:18, color:'#f0ecff', marginBottom:10 }}>Find More AI Tools for Students</h3>
          <p style={{ color:'#8b7fa8', fontSize:14, marginBottom:20 }}>Explore our verified Education hub and our updated 2027 student tools guide.</p>
          <div style={{ display:'flex', justifyContent:'center', gap:12, flexWrap:'wrap' }}>
            <Link href="/ai-tools/education" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(135deg,#7c3aed,#6366f1)', color:'#fff', textDecoration:'none', padding:'11px 24px', borderRadius:10, fontSize:13, fontWeight:700 }}>
              Education AI Hub →
            </Link>
            <Link href="/best-ai-tools-for-students-2027" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.08)', color:'#f0ecff', textDecoration:'none', padding:'11px 24px', borderRadius:10, fontSize:13, fontWeight:600 }}>
              2027 Student Guide →
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
