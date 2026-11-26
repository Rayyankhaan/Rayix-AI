import Link from 'next/link';

export default function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '14px 24px 0',
        fontSize: 12,
        color: '#8b7fa8',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 6,
      }}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.href || item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {idx > 0 && <span aria-hidden="true" style={{ opacity: 0.4 }}>/</span>}
            {isLast || !item.href ? (
              <span aria-current="page" style={{ color: '#c4b5fd', fontWeight: 600 }}>
                {item.label}
              </span>
            ) : (
              <Link href={item.href} style={{ color: '#8b7fa8', textDecoration: 'none' }}>
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
