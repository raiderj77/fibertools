/** @type {import('next').NextConfig} */

const commonSecurityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=(), usb=()',
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'unsafe-none',
  },
];

const standardPageSecurityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://yfd-umami.vercel.app https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://www.googletagmanager.com https://www.google-analytics.com https://adservice.google.com https://fundingchoicesmessages.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://fundingchoicesmessages.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google; connect-src 'self' https://yfd-umami.vercel.app https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://adservice.google.com https://fundingchoicesmessages.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://cdnjs.cloudflare.com; worker-src 'self' blob: https://cdnjs.cloudflare.com; object-src 'none'; base-uri 'none'",
  },
];

const embedPageSecurityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'; frame-ancestors 'self' https:",
  },
  {
    key: 'X-Robots-Tag',
    value: 'noindex, nofollow',
  },
];

const planningPackDownloadHeaders = [
  {
    key: 'Cache-Control',
    value: 'no-store, max-age=0',
  },
  {
    key: 'Pragma',
    value: 'no-cache',
  },
  {
    key: 'Referrer-Policy',
    value: 'no-referrer',
  },
  {
    key: 'X-Robots-Tag',
    value: 'noindex, nofollow, noarchive',
  },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'none'; frame-ancestors 'none'",
  },
];

const nextConfig = {
  trailingSlash: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: commonSecurityHeaders,
      },
      {
        source: '/((?!embed(?:/|$)).*)',
        headers: standardPageSecurityHeaders,
      },
      {
        source: '/embed/:path*',
        headers: embedPageSecurityHeaders,
      },
      {
        source: '/api/planning-pack/:path*',
        headers: planningPackDownloadHeaders,
      },
      {
        source: '/api/stitchproof/:path*',
        headers: planningPackDownloadHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/yarn-weight-comparison',
        destination: '/yarn-weight-chart',
        permanent: true,
      },
      {
        source: '/blog/knitting-abbreviations-guide',
        destination: '/abbreviation-glossary',
        permanent: true,
      },
      {
        source: '/blog/gauge-calculator-guide',
        destination: '/gauge-calculator',
        permanent: true,
      },
      {
        source: '/blog/needle-size-chart-guide',
        destination: '/needle-converter',
        permanent: true,
      },
      {
        source: '/blog/spinning-wheel-guide',
        destination: '/spinning-ratio-calculator',
        permanent: true,
      },
      {
        source: '/blog/increase-decrease-guide',
        destination: '/increase-decrease-calculator',
        permanent: true,
      },
      {
        source: '/blog/weaving-sett-guide',
        destination: '/weaving-sett-calculator',
        permanent: true,
      },
      {
        source: '/blog/yarn-weight-chart-guide',
        destination: '/yarn-weight-chart',
        permanent: true,
      },
      {
        source: '/blog/color-pooling-guide',
        destination: '/color-pooling-calculator',
        permanent: true,
      },
      {
        source: '/blog/needle-guide-guide',
        destination: '/needle-guide',
        permanent: true,
      },
      {
        source: '/blog/needle-converter-guide',
        destination: '/needle-guide',
        permanent: true,
      },
      {
        source: '/blog/abbreviation-glossary-guide',
        destination: '/abbreviation-glossary',
        permanent: true,
      },
      {
        source: '/blog/yarn-calculator-guide',
        destination: '/yarn-calculator',
        permanent: true,
      },
      {
        source: '/blog/cross-stitch-calculator-guide',
        destination: '/cross-stitch-calculator',
        permanent: true,
      },
      {
        source: '/blog/stitch-quick-reference-guide',
        destination: '/stitch-quick-reference',
        permanent: true,
      },
      {
        source: '/blog/stitch-pattern-calculator-guide',
        destination: '/stitch-pattern-calculator',
        permanent: true,
      },
      {
        source: '/blog/uk-to-us-converter-guide',
        destination: '/uk-to-us-converter',
        permanent: true,
      },
      {
        source: '/blog/how-many-yards-to-make-a-blanket',
        destination: '/blanket-calculator',
        permanent: true,
      },
      {
        source: '/blog/best-yarn-for-baby-blanket',
        destination: '/best-yarn-for-blankets',
        permanent: true,
      },
      {
        source: '/blog/sock-knitting-guide',
        destination: '/sock-calculator',
        permanent: true,
      },
      {
        source: '/blog/granny-square-guide',
        destination: '/guides/granny-square-blanket-guide',
        permanent: true,
      },
      {
        source: '/blog/sweater-yarn-estimation-guide',
        destination: '/yarn-calculator',
        permanent: true,
      },
      {
        source: '/blog/cast-on-guide',
        destination: '/cast-on-calculator',
        permanent: true,
      },
      {
        source: '/blog/yarn-fiber-types-guide',
        destination: '/guides/fiber-content-guide',
        permanent: true,
      },
      {
        source: '/blog/crochet-circle-guide',
        destination: '/guides/flat-circle-crochet-guide',
        permanent: true,
      },
      {
        source: '/blog/scrap-yarn-stash-busting-guide',
        destination: '/guides/yarn-stash-management-guide',
        permanent: true,
      },
      {
        source: '/blog/needle-guide-types',
        destination: '/guides/needle-sizes-guide',
        permanent: true,
      },
      {
        source: '/blog/cross-stitch-fabric-count',
        destination: '/cross-stitch-calculator',
        permanent: true,
      },
      {
        source: '/blog/:path*',
        destination: '/guides',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
