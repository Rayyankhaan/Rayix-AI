import { useEffect } from 'react';
import Head from 'next/head';
import Script from 'next/script';
import { useRouter } from 'next/router';
import Navbar from './Navbar';
import Footer from './Footer';
import Breadcrumbs from './Breadcrumbs';
import { SITE_URL } from '../lib/seo';
import { trackAIReferralOnce } from '../lib/analytics';

export default function Layout({
  children,
  title = 'Rayix AI',
  description = 'Rayix AI — Discover 1000+ AI tools for developers, students, and businesses. Free AI prompt maker, foundation model database. Free forever.',
  keywords = 'AI tools, artificial intelligence tools, best AI tools 2026, best AI tools 2027, free AI tools, AI tools directory, ChatGPT alternatives, AI image generators, AI coding tools, AI for students, AI for business',
  ogImage = '/og-image.svg',
  ogType = 'website',
  canonicalPath,
  noindex = false,
  breadcrumbs = [],
  structuredData = null,
  articleMeta = null,
}) {
  const router = useRouter();
  const cleanAsPath = (router.asPath || '/').split('?')[0].split('#')[0] || '/';
  const resolvedPath = canonicalPath !== undefined ? canonicalPath : cleanAsPath;
  const normalizedPath = resolvedPath === '/' ? '' : resolvedPath.replace(/\/$/, '');
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  const fullTitle =
    title === 'Rayix AI'
      ? 'Rayix AI — 1000+ AI Tools Directory | Free AI Tools'
      : title.includes('Rayix AI')
      ? title
      : `${title} | Rayix AI`;

  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.label,
            item: b.href ? `${SITE_URL}${b.href === '/' ? '' : b.href}` : canonicalUrl,
          })),
        }
      : null;

  const extraSchemas = Array.isArray(structuredData)
    ? structuredData.filter(Boolean)
    : structuredData
    ? [structuredData]
    : [];

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

  useEffect(() => {
    trackAIReferralOnce();
  }, [cleanAsPath]);

  return (
    <>
      <Head>
        {/* Primary SEO */}
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content="Rayix AI Editorial Team" />
        <meta name="robots" content={robotsContent} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Search Console & Bing Webmaster verification (when configured) */}
        {gscVerification && <meta name="google-site-verification" content={gscVerification} />}
        {bingVerification && <meta name="msvalidate.01" content={bingVerification} />}

        {/* Open Graph */}
        <meta property="og:type" content={ogType} />
        <meta property="og:site_name" content="Rayix AI" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`${SITE_URL}${ogImage}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        {articleMeta?.datePublished && (
          <meta property="article:published_time" content={articleMeta.datePublished} />
        )}
        {articleMeta?.dateModified && (
          <meta property="article:modified_time" content={articleMeta.dateModified} />
        )}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rayixai" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${SITE_URL}${ogImage}`} />

        {/* Structured Data — WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Rayix AI',
              description:
                'AI tools directory, foundation model database, comparison guides, and free browser utilities.',
              url: SITE_URL,
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: `${SITE_URL}/ai-tools?search={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
              },
              publisher: {
                '@type': 'Organization',
                name: 'Rayix AI',
                url: SITE_URL,
                logo: {
                  '@type': 'ImageObject',
                  url: `${SITE_URL}/logo.svg`,
                  width: 512,
                  height: 512,
                },
              },
            }),
          }}
        />

        {/* Structured Data — Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Rayix AI',
              alternateName: ['Rayix AI Tools', 'RayixAI'],
              url: SITE_URL,
              logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/logo.svg`,
                width: 512,
                height: 512,
              },
              image: `${SITE_URL}/og-image.svg`,
              description:
                'Rayix AI is a curated AI tools directory, foundation model database, comparison hub, and free prompt & developer utilities platform.',
              foundingDate: '2026',
              knowsAbout: [
                'Artificial Intelligence',
                'AI Tools',
                'Machine Learning',
                'Large Language Models',
                'AI Image Generation',
                'AI Video Generation',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'hello@rayix-ai.com',
                contactType: 'customer support',
                availableLanguage: 'English',
              },
              sameAs: ['https://twitter.com/rayixai', 'https://x.com/rayixai'],
            }),
          }}
        />

        {/* Structured Data — BreadcrumbList */}
        {breadcrumbSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
        )}

        {/* Page-specific Structured Data */}
        {extraSchemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

        {/* Favicon & Manifest */}
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <meta name="theme-color" content="#7c3aed" />
        <link rel="manifest" href="/manifest.json" />
      </Head>

      {/* Google Analytics 4 (only loads when NEXT_PUBLIC_GA_ID is set) */}
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      {/* Microsoft Clarity (only loads when NEXT_PUBLIC_CLARITY_ID is set) */}
      {clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      )}

      <div
        style={{
          background: '#0a0614',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          color: '#f0ecff',
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <Navbar />
        <main style={{ flex: 1, paddingTop: 64 }}>
          {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
