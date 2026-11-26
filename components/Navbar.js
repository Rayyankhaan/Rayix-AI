import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const navLinks = [
  { href: '/best-ai-tools-2027', label: '2027 Guide' },
  { href: '/ai-tools', label: 'AI Tools' },
  { href: '/ai-models', label: 'Models' },
  { href: '/compare', label: 'Compare' },
  { href: '/prompt-maker', label: 'Prompts' },
  { href: '/free-tools', label: 'Free Tools' },
  { href: '/blog', label: 'Blog' },
  { href: '/tutorials', label: 'Tutorials' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [router.asPath]);

  return (
    <header>
      <nav
        aria-label="Main navigation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: scrolled || menuOpen ? 'rgba(10,6,20,0.96)' : 'rgba(10,6,20,0.65)',
          backdropFilter: 'blur(20px)',
          borderBottom: scrolled || menuOpen ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(255,255,255,0.03)',
          transition: 'all .3s',
          padding: '0 24px',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            <img src="/logo.svg" alt="Rayix AI logo" width={28} height={28} style={{ borderRadius: 7 }} />
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: '#f0ecff' }}>
              Rayix AI
            </span>
          </Link>

          {/* Desktop links */}
          <div className="nav-desktop">
            {navLinks.map((link) => {
              const active =
                router.pathname === link.href ||
                (link.href !== '/' && router.asPath.startsWith(link.href));
              const isHighlight = link.href === '/best-ai-tools-2027';
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    color: active ? '#c4b5fd' : isHighlight ? '#a78bfa' : '#8b7fa8',
                    fontSize: 13,
                    fontWeight: isHighlight ? 700 : 500,
                    textDecoration: 'none',
                    padding: '7px 11px',
                    borderRadius: 10,
                    transition: 'all .2s',
                    background: active
                      ? 'rgba(167,139,250,0.14)'
                      : isHighlight
                      ? 'rgba(124,58,237,0.1)'
                      : 'transparent',
                    border: isHighlight ? '1px solid rgba(124,58,237,0.28)' : '1px solid transparent',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle button */}
          <button
            type="button"
            className="nav-mobile-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#f0ecff',
              fontSize: 18,
              cursor: 'pointer',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu drawer */}
        {menuOpen && (
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              padding: '12px 0 20px',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 8,
              borderTop: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {navLinks.map((link) => {
              const active = router.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    color: active ? '#c4b5fd' : '#d8d0ec',
                    background: active ? 'rgba(124,58,237,0.18)' : 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 10,
                    padding: '10px 12px',
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
