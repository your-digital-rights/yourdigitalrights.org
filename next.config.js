const ALT_LANGUAGES = require("./ydr-config.json").altLanguages;
const LOCALES = Object.keys(ALT_LANGUAGES);

module.exports = {
  async redirects() {
    return [
      {
        source: '/',
        has: [
          {
            type: 'query',
            key: 'company',
            value: '(?<company>.*)',
          },
        ],
        destination: '/d/:company',
        permanent: true,
      },
      {
        source: '/data-brokers',
        destination: 'https://databrokerswatch.org/top-ten',
        permanent: false,
      },
      // "az" was Crowdin's in-context translation pseudo-locale, now retired.
      // Unprefixed paths are matched as default-locale paths, hence "/en".
      {
        source: '/en/az',
        destination: '/',
        permanent: true,
        locale: false,
      },
      {
        source: '/en/az/:path*',
        destination: '/:path*',
        permanent: true,
        locale: false,
      },
    ]
  },
	async rewrites() {
			return [
        {
          source: "/save",
          destination: "/api/save",
        },        
        { 
          source: "/companies", 
          destination: "/api/companies",
        },
        {
          source: '/sitemaps.xml',
          destination: '/dynamic-sitemaps',
        },
        {
          source: '/sitemaps-:page.xml',
          destination: '/dynamic-sitemaps/:page',
        },        
			];
	},
  i18n: {
    // These are all the locales you want to support in
    // your application
    locales: LOCALES,
    defaultLocale: "en",   
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'logo.uplead.com',
      },
    ],
  },  
  async headers() {
    return [
      {
        // Apply these headers to all routes in your application.
        source: '/(.*)',
        headers: [
          {
            key: 'Referrer-Policy',
            value: 'same-origin'
          },             
          {
            key: 'Content-Security-Policy',
            value: "upgrade-insecure-requests ; default-src * 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval' *.innocraft.cloud js.stripe.com static.cloudflareinsights.com ajax.cloudflare.com *.vercel-scripts.com; font-src 'self' fonts.gstatic.com fonts.googleapis.com; img-src 'self' data: logo.uplead.com; frame-src 'self' js.stripe.com"
          },            
        ],
      },
      {
        // Domains
        source: '/d/:slug*', // auto-applies to all locales
        headers: [
          // CDN-friendly caching for HTML
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=2592000, stale-while-revalidate=86400, stale-if-error=604800' },
        ],
      },
    ]
  },
};
