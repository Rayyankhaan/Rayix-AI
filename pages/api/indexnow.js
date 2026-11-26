import { SITE_URL } from '../../lib/seo';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const indexNowKey = process.env.INDEXNOW_KEY;
  if (!indexNowKey) {
    return res.status(503).json({
      error: 'INDEXNOW_KEY is not configured on the server.',
    });
  }

  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET;
  if (adminSecret) {
    const provided = req.headers['x-indexnow-secret'];
    if (provided !== adminSecret) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  const rawUrls = Array.isArray(req.body?.urls) ? req.body.urls : [];
  if (rawUrls.length === 0) {
    return res.status(400).json({ error: 'Provide a non-empty urls array.' });
  }

  const normalizedHost = new URL(SITE_URL).host;
  const urlList = rawUrls
    .slice(0, 1000)
    .map((u) => {
      if (typeof u !== 'string') return null;
      if (u.startsWith('/')) return `${SITE_URL}${u}`;
      try {
        const parsed = new URL(u);
        return parsed.host === normalizedHost ? parsed.toString() : null;
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  if (urlList.length === 0) {
    return res.status(400).json({ error: `No valid URLs matching ${SITE_URL}.` });
  }

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: normalizedHost,
        key: indexNowKey,
        keyLocation: `${SITE_URL}/${indexNowKey}.txt`,
        urlList,
      }),
    });

    const text = await response.text();
    return res.status(response.ok ? 200 : 502).json({
      submitted: urlList.length,
      indexNowStatus: response.status,
      detail: text || 'OK',
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to contact IndexNow endpoint.' });
  }
}
