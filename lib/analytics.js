// Client-side analytics & AI referral attribution utilities
// Fires cleanly only when GA4 (gtag) or Microsoft Clarity is active in production.

const AI_REFERRER_DOMAINS = [
  { match: 'chatgpt.com', source: 'ChatGPT' },
  { match: 'chat.openai.com', source: 'ChatGPT' },
  { match: 'perplexity.ai', source: 'Perplexity' },
  { match: 'gemini.google.com', source: 'Gemini' },
  { match: 'claude.ai', source: 'Claude' },
  { match: 'copilot.microsoft.com', source: 'Copilot' },
  { match: 'you.com', source: 'You.com' },
];

export function detectAIReferral() {
  if (typeof window === 'undefined') return null;
  try {
    const ref = document.referrer || '';
    const params = new URLSearchParams(window.location.search);
    const utmSource = (params.get('utm_source') || '').toLowerCase();

    for (const item of AI_REFERRER_DOMAINS) {
      if (ref.toLowerCase().includes(item.match) || utmSource.includes(item.source.toLowerCase())) {
        return item.source;
      }
    }
  } catch {}
  return null;
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    if (typeof window.clarity === 'function') {
      window.clarity('event', eventName);
    }
  } catch {}
}

export function trackAIReferralOnce() {
  if (typeof window === 'undefined') return;
  try {
    const key = 'rayix_ai_ref_tracked';
    if (sessionStorage.getItem(key)) return;
    const aiSource = detectAIReferral();
    if (aiSource) {
      sessionStorage.setItem(key, aiSource);
      trackEvent('ai_referral_landing', {
        ai_platform: aiSource,
        landing_path: window.location.pathname,
      });
    }
  } catch {}
}
