/**
 * Lighthouse CI budgets (plan, Section 11), mobile profile. The build fails if any is exceeded.
 * Lab tests can't measure INP; Total Blocking Time stands in for it.
 * The home page carries the GSAP animations, so its JS budget is 70 KB gzipped; every other
 * page stays at 15 KB. Add new page types to `url`.
 */
const KB = 1024;

const shared = {
  'categories:performance': ['error', { minScore: 0.95 }],
  'categories:accessibility': ['error', { minScore: 1 }],
  'categories:best-practices': ['error', { minScore: 1 }],
  'categories:seo': ['error', { minScore: 1 }],
  'largest-contentful-paint': ['error', { maxNumericValue: 2000 }],
  'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
  'total-blocking-time': ['error', { maxNumericValue: 200 }],
  'resource-summary:font:size': ['error', { maxNumericValue: 120 * KB }],
};

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: [
        'http://localhost/index.html',
        'http://localhost/en/index.html',
        'http://localhost/realisations/index.html',
        'http://localhost/realisations/le-cro-magnon/index.html',
        'http://localhost/enseignes/lettres-lumineuses/index.html',
        'http://localhost/soumission/index.html',
        'http://localhost/loi-96-enseignes/index.html',
      ],
      numberOfRuns: 1,
      settings: {
        // Lighthouse's default is a throttled mobile phone.
        chromeFlags: '--no-sandbox',
      },
    },
    assert: {
      assertMatrix: [
        {
          matchingUrlPattern: '^http://localhost(:\\d+)?/(en/)?index\\.html$',
          assertions: {
            ...shared,
            'resource-summary:script:size': ['error', { maxNumericValue: 70 * KB }],
          },
        },
        {
          matchingUrlPattern: '^http://localhost(:\\d+)?/(?!(en/)?index\\.html$).+',
          assertions: {
            ...shared,
            'resource-summary:script:size': ['error', { maxNumericValue: 15 * KB }],
          },
        },
      ],
    },
    // Reports stay on the CI machine (uploaded as a build artifact), not on a public server.
    upload: {
      target: 'filesystem',
      outputDir: './.lighthouseci/reports',
    },
  },
};
