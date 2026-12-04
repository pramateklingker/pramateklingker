/**
 * Routes implemented directly as static Astro pages rather than content
 * documents. They still belong to the public route surface and must satisfy
 * the baseline route check and internal menu links.
 */
export const STATIC_ROUTES = [
  '/services',
  '/en/services',
  '/articles',
  '/en/articles',
] as const;

/**
 * Route keys documented in docs/architecture/INFORMATION-ARCHITECTURE.md §3.
 * These are documentation identifiers, not content IDs.
 */
export const BASELINE_ROUTES = [
  '/',
  '/en',
  '/about-us',
  '/en/about-us',
  '/certificate',
  '/en/certificate',
  '/contact-us',
  '/en/contact-us',
  '/services',
  '/en/services',
  '/services/konsultasi-perizinan-lingkungan',
  '/en/services/environmental-consulting-licensing',
  '/services/laboratorium-lingkungan',
  '/en/services/environmental-laboratory',
  '/services/pemantauan-kualitas-air-limbah',
  '/en/services/wastewater-quality-monitoring',
  '/services/riksa-uji-k3-lingkungan-kerja',
  '/en/services/occupational-health-safety-ohs-workplace-environmental-testing',
  '/services/biomonitoring',
  '/en/services/biomonitoring',
  '/services/greenship-building-assessment',
  '/en/services/greenship-building-assessment',
  '/services/rohs-soc-test',
  '/en/services/rohs-soc-testing',
  '/articles',
  '/en/articles',
] as const;

/** Slugs that a `page` document must never take because they shadow static routes. */
export const RESERVED_PAGE_SLUGS = ['articles', 'services', 'en', '404'] as const;
