import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import ToolCard from '../components/ToolCard';
import { aiTools, categories } from '../data/aiTools';
import { aiModels } from '../data/aiModels';
import { getUniqueTools, AI_TOOL_CATEGORY_PAGES } from '../lib/seo';

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], animId;
    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
    function init() {
      particles = Array.from({ length: 70 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 2 + .5, opacity: Math.random() * .5 + .2,
        color: Math.random() > .5 ? '124,58,237' : '99,102,241',
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(99,102,241,0.04)'; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) { ctx.strokeStyle = `rgba(124,58,237,${(.15*(1-d/120)).toFixed(3)})`; ctx.lineWidth=.5; ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke(); }
        }
      }
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity})`; ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    }
    resize(); init(); draw();
    const ro = new ResizeObserver(() => { resize(); init(); });
    ro.observe(canvas);
    return () => { cancelAnimationFrame(animId); ro.disconnect(); };
  }, []);
  return <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} />;
}

function MarqueeRow({ tools, reverse = false }) {
  const doubled = [...tools, ...tools];
  return (
    <div style={{ overflow:'hidden', maskImage:'linear-gradient(90deg,transparent,black 8%,black 92%,transparent)' }} aria-hidden="true">
      <div style={{ display:'flex', gap:16, width:'max-content', animation:`${reverse?'marqueeRev':'marquee'} 32s linear infinite` }}>
        {doubled.map((t, i) => (
          <a key={i} href={t.url} target="_blank" rel="noopener noreferrer" tabIndex={-1}
            style={{ background:'#1a1330', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'14px 18px', display:'flex', alignItems:'center', gap:10, flexShrink:0, textDecoration:'none', transition:'all .3s' }}>
            <div style={{width:36,height:36,borderRadius:10,background:t.color+'22',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>{t.logo}</div>
            <div>
              <div style={{color:'#f0ecff',fontSize:13,fontWeight:700,fontFamily:'Syne,sans-serif'}}>{t.name}</div>
              <div style={{color:'#8b7fa8',fontSize:11}}>{t.category}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background:'#1a1330', border:`1px solid ${open?'rgba(124,58,237,0.4)':'rgba(255,255,255,0.06)'}`, borderRadius:16, padding:'20px 24px', transition:'all .3s' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        style={{ width:'100%', background:'none', border:'none', display:'flex', justifyContent:'space-between', alignItems:'center', gap:16, cursor:'pointer', textAlign:'left', padding:0, fontFamily:'inherit' }}
      >
        <h3 style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:15, color:'#f0ecff', margin:0 }}>{q}</h3>
        <span style={{ color:'#a78bfa', fontSize:20, transform:open?'rotate(45deg)':'none', transition:'transform .3s', flexShrink:0 }}>+</span>
      </button>
      {open && <p style={{ color:'#8b7fa8', fontSize:14, lineHeight:1.7, margin:'12px 0 0' }}>{a}</p>}
    </div>
  );
}

const features = [
  { icon:'🎨', title:'AI Prompt Maker', desc:'8 specialized builders — image, video, coding, audio & more. Generate structured prompts in seconds.', href:'/prompt-maker' },
  { icon:'🔍', title:'Smart Directory', desc:'Filter verified AI tools by category, free-tier availability, and workflow tags without account walls.', href:'/ai-tools' },
  { icon:'💰', title:'Find Free Alternatives', desc:'We track free plans and open-weight models so you know what is free vs paid before signing up.', href:'/ai-tools/free' },
  { icon:'⚖️', title:'Side-by-Side Comparisons', desc:'Factual head-to-head guides comparing ChatGPT, Claude, Gemini, Cursor, Copilot, Midjourney, and FLUX.', href:'/compare' },
  { icon:'🛠️', title:'Free Browser Tools', desc:'7 built-in client-side developer utilities — password generator, JSON formatter, word counter, and more.', href:'/free-tools' },
  { icon:'🧬', title:'AI Models Database', desc:'Foundation models indexed with parameter counts, context windows, Hugging Face repos, and papers.', href:'/ai-models' },
];

export default function HomePage() {
  const uniqueTools = getUniqueTools();
  const featuredTools = uniqueTools.filter(t => t.featured).slice(0, 8);
  const row1 = featuredTools.slice(0, 8);
  const row2 = uniqueTools.filter(t => t.featured).slice(4, 12);
  const catCount = categories.length - 1;

  const faqData = [
    { q:'Is Rayix AI free to use?', a:`Yes — completely free. No signup, no login, and no credit card required to browse ${uniqueTools.length}+ AI tools, inspect ${aiModels.length} foundation models, or use the Prompt Maker and browser utilities.` },
    { q:'What are the best free AI tools without signup?', a:'You can use Rayix AI’s Prompt Maker and 7 browser developer utilities immediately without an account, alongside guest-mode Perplexity search and local open-weight models via Ollama.' },
    { q:'How often are tool listings and pricing verified?', a:'We verify official vendor pricing, free-plan availability, and category metadata on a rolling monthly cycle and publish our methodology openly on the About page.' },
    { q:'What is inside the 2027 AI Tools Hub?', a:'Our 2027 Hub organizes verified tools across 14 role and category guides—including free tools, students, developers, coding, image & video generation, research, agents, and open-source models.' },
  ];

  return (
    <Layout
      title="Rayix AI — AI Tools Directory, Models Database & 2027 Guide"
      description={`Discover and compare ${uniqueTools.length}+ verified AI tools across ${catCount} categories, ${aiModels.length} foundation models, side-by-side comparisons, and free prompt builders.`}
      keywords="AI tools directory, best AI tools 2027, best AI tools 2026, free AI tools, AI tools for developers, AI tools for students, AI image generators, AI coding tools, ChatGPT alternatives, open source AI models"
      canonicalPath="/"
    >
      <style>{`
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes marqueeRev{from{transform:translateX(-50%)}to{transform:translateX(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        .a1{animation:fadeUp .9s .05s ease both}
        .a2{animation:fadeUp .9s .15s ease both}
        .a3{animation:fadeUp .9s .25s ease both}
        .a4{animation:fadeUp .9s .35s ease both}
        .feat-card{transition:transform .3s,border-color .3s}
        .feat-card:hover{transform:translateY(-6px)!important;border-color:rgba(124,58,237,0.35)!important}
      `}</style>
      <div style={{ background:'#0a0614', color:'#f0ecff', fontFamily:"'DM Sans',sans-serif" }}>

        {/* HERO */}
        <section style={{ position:'relative', minHeight:560, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'72px 24px 56px', overflow:'hidden' }}>
          <ParticleCanvas />
          <div style={{ position:'relative', zIndex:10 }}>
            <div className="a1" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(124,58,237,0.15)', border:'1px solid rgba(124,58,237,0.3)', color:'#c4b5fd', borderRadius:100, padding:'6px 18px', fontSize:12, fontWeight:500, letterSpacing:'.04em', marginBottom:24 }}>
              ✦ {uniqueTools.length}+ Verified AI Tools · {catCount} Categories · Free Forever
            </div>
            <h1 className="a2" style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(40px,8vw,78px)', fontWeight:800, lineHeight:1.05, letterSpacing:'-.03em', marginBottom:22 }}>
              The AI Tools<br />
              <span style={{ background:'linear-gradient(135deg,#a78bfa,#6366f1,#06b6d4)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Universe</span>
            </h1>
            <p className="a3" style={{ fontSize:'clamp(16px,2vw,20px)', color:'#8b7fa8', maxWidth:560, lineHeight:1.7, margin:'0 auto 36px', fontWeight:300 }}>
              Discover, compare, and verify {uniqueTools.length}+ AI tools and {aiModels.length} foundation models for coding, research, image, video, and productivity — completely free, no signup needed.
            </p>
            <div className="a4" style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/best-ai-tools-2027" style={{ background:'linear-gradient(135deg,#7c3aed,#6366f1)', color:'#fff', textDecoration:'none', padding:'15px 30px', borderRadius:14, fontSize:15, fontWeight:700, boxShadow:'0 0 40px rgba(99,102,241,0.4)' }}>
                Best AI Tools in 2027 →
              </Link>
              <Link href="/ai-tools" style={{ background:'rgba(255,255,255,0.07)', color:'#f0ecff', textDecoration:'none', padding:'15px 30px', borderRadius:14, fontSize:15, fontWeight:600, border:'1px solid rgba(255,255,255,0.12)' }}>
                Explore {uniqueTools.length}+ Tools
              </Link>
              <Link href="/prompt-maker" style={{ background:'rgba(255,255,255,0.04)', color:'#c4b5fd', textDecoration:'none', padding:'15px 26px', borderRadius:14, fontSize:15, fontWeight:600, border:'1px solid rgba(255,255,255,0.1)' }}>
                Try Prompt Maker
              </Link>
            </div>
          </div>
        </section>

        {/* PROMINENT 2027 AI TOOLS HUB BANNER */}
        <section style={{ maxWidth:1100, margin:'0 auto 48px', padding:'0 24px' }}>
          <div style={{ background:'linear-gradient(135deg, rgba(124,58,237,0.16), rgba(6,182,212,0.1))', border:'1px solid rgba(124,58,237,0.32)', borderRadius:22, padding:'28px 28px', display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
              <div>
                <div style={{ fontSize:11, fontWeight:700, color:'#a78bfa', letterSpacing:'.08em', textTransform:'uppercase', marginBottom:6 }}>
                  Featured Hub · Verified November 2026
                </div>
                <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(22px,3.5vw,30px)', fontWeight:800, color:'#f0ecff', margin:0 }}>
                  2027 AI Tools Hub: Verified Guides & Comparisons
                </h2>
              </div>
              <Link href="/best-ai-tools-2027" style={{ background:'linear-gradient(135deg,#7c3aed,#6366f1)', color:'#fff', textDecoration:'none', padding:'10px 20px', borderRadius:12, fontSize:13, fontWeight:700 }}>
                Open 2027 Pillar Guide →
              </Link>
            </div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
              {[
                ['Best Free AI Tools 2027', '/best-free-ai-tools-2027'],
                ['AI Tools for Students 2027', '/best-ai-tools-for-students-2027'],
                ['AI Coding Tools 2027', '/best-ai-coding-tools-2027'],
                ['AI Image Generators 2027', '/best-ai-image-generators-2027'],
                ['AI Video Generators 2027', '/best-ai-video-generators-2027'],
                ['AI Agents 2027', '/best-ai-agents-2027'],
                ['Open-Source Models 2027', '/best-open-source-ai-models-2027'],
                ['ChatGPT Alternatives 2027', '/best-chatgpt-alternatives-2027'],
              ].map(([label, href]) => (
                <Link key={href} href={href} style={{ background:'rgba(10,6,20,0.6)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:999, padding:'6px 13px', fontSize:12, fontWeight:600, color:'#c4b5fd', textDecoration:'none' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ display:'flex', justifyContent:'center', flexWrap:'wrap', padding:'0 24px 56px', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
          {[
            [`${uniqueTools.length}+`, 'Unique AI Tools'],
            [`${catCount}`, 'Categories'],
            [`${aiModels.length}`, 'AI Models'],
            ['Free', 'No Login Needed'],
          ].map(([n,l]) => (
            <div key={l} style={{ textAlign:'center', padding:'16px 36px', borderRight:'1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontFamily:'Syne,sans-serif', fontSize:32, fontWeight:800, background:'linear-gradient(135deg,#a78bfa,#06b6d4)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{n}</div>
              <div style={{ fontSize:12, color:'#8b7fa8', marginTop:4, letterSpacing:'.04em' }}>{l}</div>
            </div>
          ))}
        </section>

        {/* MARQUEE */}
        <section style={{ padding:'56px 0', display:'flex', flexDirection:'column', gap:16, overflow:'hidden' }}>
          <MarqueeRow tools={row1} />
          <MarqueeRow tools={row2} reverse />
        </section>

        {/* CATEGORY HUBS */}
        <section style={{ padding:'12px 24px 64px', maxWidth:1100, margin:'0 auto' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12, marginBottom:24 }}>
            <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:26, fontWeight:800, margin:0 }}>Browse by Category</h2>
            <Link href="/compare" style={{ color:'#a78bfa', fontSize:13, fontWeight:600, textDecoration:'none' }}>View Side-by-Side Comparisons →</Link>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(210px, 1fr))', gap:12 }}>
            {Object.values(AI_TOOL_CATEGORY_PAGES).map((c) => (
              <Link key={c.slug} href={`/ai-tools/${c.slug}`} style={{ background:'#1a1330', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'16px 18px', textDecoration:'none' }}>
                <div style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:14, color:'#f0ecff', marginBottom:4 }}>{c.title}</div>
                <div style={{ fontSize:12, color:'#8b7fa8', lineHeight:1.5 }}>{c.intro.slice(0, 72)}...</div>
              </Link>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section style={{ padding:'20px 24px 80px', maxWidth:1100, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:48 }}>
            <div style={{ fontSize:11, letterSpacing:'.1em', color:'#8b7fa8', textTransform:'uppercase', marginBottom:12 }}>Why Rayix AI</div>
            <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(28px,4vw,44px)', fontWeight:800, letterSpacing:'-.02em' }}>
              Everything to master{' '}
              <span style={{ background:'linear-gradient(135deg,#a78bfa,#6366f1)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>AI tools</span>
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:20 }}>
            {features.map((f,i) => (
              <Link key={i} href={f.href} className="feat-card" style={{ background:'#1a1330', border:'1px solid rgba(255,255,255,0.06)', borderRadius:20, padding:28, position:'relative', overflow:'hidden', textDecoration:'none', display:'block' }}>
                <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg,transparent,rgba(124,58,237,0.5),transparent)' }} />
                <div style={{ fontSize:30, marginBottom:14 }}>{f.icon}</div>
                <h3 style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:16, marginBottom:8, color:'#f0ecff', marginTop:0 }}>{f.title}</h3>
                <p style={{ fontSize:13, color:'#8b7fa8', lineHeight:1.7, margin:0 }}>{f.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* TOP TOOLS */}
        <section style={{ padding:'0 24px 80px', maxWidth:1100, margin:'0 auto' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32, flexWrap:'wrap', gap:12 }}>
            <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:28, fontWeight:800, letterSpacing:'-.02em', margin:0 }}>Featured AI Tools</h2>
            <Link href="/ai-tools" style={{ color:'#a78bfa', fontSize:14, textDecoration:'none', fontWeight:500 }}>View all {uniqueTools.length}+ →</Link>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:16 }}>
            {featuredTools.map(tool => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding:'0 24px 80px', maxWidth:760, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:36 }}>
            <div style={{ fontSize:11, letterSpacing:'.1em', color:'#8b7fa8', textTransform:'uppercase', marginBottom:12 }}>Questions & Answers</div>
            <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-.02em' }}>Common questions</h2>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {faqData.map((f,i) => <FAQ key={i} q={f.q} a={f.a} />)}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section style={{ position:'relative', overflow:'hidden', textAlign:'center', padding:'72px 24px 96px', borderTop:'1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 50%,rgba(124,58,237,0.12),transparent 70%)' }} />
          <div style={{ position:'relative', zIndex:10 }}>
            <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(30px,5vw,48px)', fontWeight:800, letterSpacing:'-.03em', marginBottom:16 }}>
              Start exploring the{' '}
              <span style={{ background:'linear-gradient(135deg,#a78bfa,#6366f1,#06b6d4)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>AI universe</span>
            </h2>
            <p style={{ color:'#8b7fa8', fontSize:17, marginBottom:36, fontWeight:300 }}>
              {uniqueTools.length}+ tools, {aiModels.length} AI models, 2027 guides, and prompt builders — all free.
            </p>
            <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/ai-tools" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(135deg,#7c3aed,#6366f1)', color:'#fff', textDecoration:'none', padding:'15px 36px', borderRadius:16, fontSize:15, fontWeight:600, boxShadow:'0 0 60px rgba(99,102,241,0.45)' }}>
                Browse AI Tools ✦
              </Link>
              <Link href="/about" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.07)', color:'#f0ecff', textDecoration:'none', padding:'15px 36px', borderRadius:16, fontSize:15, fontWeight:600, border:'1px solid rgba(255,255,255,0.12)' }}>
                Our Verification Methodology
              </Link>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}
