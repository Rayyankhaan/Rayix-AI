import {
  SITE_URL,
  LAST_VERIFIED_DATE,
  getUniqueTools,
  AI_TOOL_CATEGORY_PAGES,
  MODEL_CATEGORY_PAGES,
  PROMPT_CATEGORY_PAGES,
} from '../lib/seo';
import { BLOG_ARTICLES } from '../data/editorial';
import { COMPARISON_LIST } from '../data/comparisons';
import { HUB_2027_SLUGS } from '../data/hub2027';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlList() {
  const entries = new Map();

  const add = (path, priority, changefreq, lastmod = LAST_VERIFIED_DATE) => {
    const cleanPath = path === '/' ? '/' : `/${String(path).replace(/^\/+/, '')}`;
    if (!entries.has(cleanPath)) {
      entries.set(cleanPath, { url: cleanPath, priority, changefreq, lastmod });
    }
  };

  // Core canonical pages
  add('/', '1.0', 'daily');
  add('/best-ai-tools-2027', '0.95', 'weekly');
  add('/ai-tools', '0.9', 'daily');
  add('/ai-models', '0.9', 'weekly');
  add('/compare', '0.85', 'weekly');
  add('/prompt-maker', '0.85', 'weekly');
  add('/free-tools', '0.8', 'weekly');
  add('/blog', '0.85', 'daily');
  add('/tutorials', '0.7', 'weekly');
  add('/about', '0.6', 'monthly');
  add('/contact', '0.5', 'monthly');
  add('/privacy', '0.3', 'monthly');
  add('/terms', '0.3', 'monthly');

  // 2027 supporting guides (14 pages)
  for (const slug of HUB_2027_SLUGS) {
    add(`/${slug}`, '0.85', 'weekly');
  }

  // Programmatic category hubs
  for (const slug of Object.keys(AI_TOOL_CATEGORY_PAGES)) {
    add(`/ai-tools/${slug}`, '0.85', 'weekly');
  }
  for (const slug of Object.keys(MODEL_CATEGORY_PAGES)) {
    add(`/models/${slug}`, '0.8', 'weekly');
  }
  for (const slug of Object.keys(PROMPT_CATEGORY_PAGES)) {
    add(`/prompts/${slug}`, '0.8', 'weekly');
  }

  // Side-by-side comparisons
  for (const c of COMPARISON_LIST) {
    add(`/compare/${c.slug}`, '0.85', 'weekly', c.lastVerified || LAST_VERIFIED_DATE);
  }

  // Editorial blog articles
  for (const article of BLOG_ARTICLES) {
    add(`/blog/${article.slug}`, '0.8', 'weekly', article.updatedDate || article.date || LAST_VERIFIED_DATE);
  }

  // Unique tool detail pages
  for (const tool of getUniqueTools()) {
    add(`/tool/${tool.slug}`, '0.7', 'monthly');
  }

  return Array.from(entries.values());
}

export default function Sitemap() {
  return null;
}

export async function getServerSideProps({ res }) {
  const urls = buildUrlList();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (p) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${p.url}`)}</loc>
    <lastmod>${escapeXml(p.lastmod)}</lastmod>
    <changefreq>${escapeXml(p.changefreq)}</changefreq>
    <priority>${escapeXml(p.priority)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.write(xml);
  res.end();

  return { props: {} };
}
