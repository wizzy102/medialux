/**
 * Lighthouse CI budgets (plan, Section 11), mobile profile. The build fails if any is exceeded.
 * Lab tests can't measure INP; Total Blocking Time stands in for it.
 * Add each new public page to `url`. The home page gets a larger JS budget once the
 * hero animation lands (70 KB gzipped, Phase 3); every other page stays at 15 KB.
 */
const KB = 1024;

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: ['http://localhost/index.html', 'http://localhost/en/index.html'],
      numberOfRuns: 3,
      settings: {
        // Lighthouse's default is a throttled mobile phone.
        chromeFlags: '--no-sandbox',
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 1 }],
        'categories:seo': ['error', { minScore: 1 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
        'resource-summary:script:size': ['error', { maxNumericValue: 15 * KB }],
        'resource-summary:font:size': ['error', { maxNumericValue: 120 * KB }],
      },
    },
    // Reports stay on the CI machine (uploaded as a build artifact), not on a public server.
    upload: {
      target: 'filesystem',
      outputDir: './.lighthouseci/reports',
    },
  },
};
