import Link from 'next/link';
import { slugify } from '../lib/seo';
import { trackEvent } from '../lib/analytics';

export default function ToolCard({ tool }) {
  const detailSlug = tool.slug || slugify(tool.name);
  const accentColor = tool.color === '#000000' || tool.color === '#24292f' ? '#c4b5fd' : tool.color || '#a78bfa';

  return (
    <article
      style={{
        background: '#1a1330',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20,
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        transition: 'all .3s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div
          aria-hidden="true"
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: (tool.color || '#6366f1') + '22',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            flexShrink: 0,
          }}
        >
          {tool.logo}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
            <Link
              href={`/tool/${detailSlug}`}
              style={{
                fontFamily: 'Syne,sans-serif',
                fontWeight: 700,
                fontSize: 14,
                color: '#f0ecff',
                textDecoration: 'none',
              }}
            >
              {tool.name}
            </Link>
            {tool.featured && (
              <span
                style={{
                  background: '#fef3c722',
                  color: '#fbbf24',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: 6,
                }}
              >
                Featured
              </span>
            )}
          </div>
          <span
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#8b7fa8',
              fontSize: 11,
              padding: '2px 8px',
              borderRadius: 6,
            }}
          >
            {tool.category}
          </span>
        </div>
      </div>

      <p style={{ color: '#8b7fa8', fontSize: 13, lineHeight: 1.6, margin: 0, flex: 1 }}>{tool.description}</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11, color: '#8b7fa8' }}>
        <span>⭐ {tool.rating}</span>
        <span style={{ opacity: 0.3 }}>·</span>
        <span>{tool.users}</span>
        <span style={{ opacity: 0.3 }}>·</span>
        <span style={{ color: tool.free ? '#10b981' : '#f97316', fontWeight: 600 }}>
          {tool.free ? '✓ Free tier' : '💳 Paid'}
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tool.tags?.slice(0, 3).map((tag) => (
          <span
            key={tag}
            style={{
              background: 'rgba(255,255,255,0.04)',
              color: '#8b7fa8',
              fontSize: 10,
              padding: '3px 8px',
              borderRadius: 6,
            }}
          >
            #{tag}
          </span>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <Link
          href={`/tool/${detailSlug}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '9px 10px',
            borderRadius: 12,
            fontSize: 12,
            fontWeight: 600,
            textDecoration: 'none',
            background: 'rgba(255,255,255,0.05)',
            color: '#c4b5fd',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          Details →
        </Link>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('tool_outbound_click', { tool_name: tool.name, category: tool.category })}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '9px 10px',
            borderRadius: 12,
            fontSize: 12,
            fontWeight: 600,
            textDecoration: 'none',
            background: (tool.color || '#6366f1') + '18',
            color: accentColor,
            border: `1px solid ${tool.color || '#6366f1'}33`,
          }}
        >
          Visit Site ↗
        </a>
      </div>
    </article>
  );
}
