import { products } from './products';
import { allServices, people, profileReady, servicePath } from './services';
import { liveCaseStudies } from './work';
import { liveListedClients } from './clients';

// Every indexable page and the date its content last changed. The Insights articles keep their own dates, in their
// files (src/content/insights/); the sitemap adds them.
// The sitemap's <lastmod> comes from here, so only bump a date when the page really changed.
export const staticPages = [
  { path: '/', updated: '2026-12-24' },
  { path: '/products/', updated: '2026-12-05' },
  { path: '/services/', updated: '2026-12-18' },
  { path: '/about/', updated: '2026-12-18' },
  { path: '/contact/', updated: '2026-11-17' },
];

const aboutUpdated = staticPages.find((p) => p.path === '/about/')?.updated ?? staticPages[0].updated;

export const allPages = [
  ...staticPages,
  ...products.map((p) => ({ path: `/products/${p.slug}/`, updated: p.updated })),
  ...allServices.map((s) => ({ path: servicePath(s), updated: s.updated })),
  // Case studies and profile pages join only once they are live, never as drafts.
  ...(liveCaseStudies.length + liveListedClients.length > 0
    ? [{ path: '/work/', updated: [...liveCaseStudies, ...liveListedClients].map((c) => c.updated).sort().at(-1) ?? aboutUpdated }]
    : []),
  ...liveCaseStudies.map((c) => ({ path: `/work/${c.slug}/`, updated: c.updated })),
  ...people.filter(profileReady).map((m) => ({ path: `/about/${m.slug}/`, updated: m.updated })),
];

export const updatedFor = (path: string) =>
  allPages.find((p) => p.path === path)?.updated ?? staticPages[0].updated;
