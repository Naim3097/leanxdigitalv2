import { showDrafts } from './drafts';
import { assets, direction, placements, type Placement } from '../data/brand-assets';

// The brand asset map: the checklist in src/data/brand-assets.ts, the /brand-assets/ page that lists it, and
// an overlay on every page that outlines each spot where a brand asset goes (scripts/asset-map.js). Like the
// drafts, it exists only in `astro dev`, on Vercel preview deployments and in builds run with SHOW_DRAFTS=1.
// `npm run dev:assets` (SHOW_ASSETS=1) shows it on the clean site, with the drafts hidden and the overlay open.
// Production builds leave it out completely: no page, no script, no data.
export const showAssetMap = showDrafts || process.env.SHOW_ASSETS === '1';

/** The overlay opens by itself when the map was asked for on its own (`npm run dev:assets`). */
export const assetMapOpen = process.env.SHOW_ASSETS === '1';

/** Outline colours on the map, one per asset family, chosen to read on light, dark and colour sections.
 * They belong to the map only, not to the brand. */
export const familyColours: Record<string, string> = {
  // A dark amber for logos: white label text on it reads at 6.8:1
  LG: '#854d0e',
  IC: '#0e7490',
  PH: '#15803d',
  '3D': '#1d4ed8',
  UI: '#6d28d9',
  WK: '#be185d',
  IL: '#c2410c',
  MO: '#b91c1c',
  GR: '#4d7c0f',
  DOC: '#334155',
  FT: '#111827',
};

export const familyOf = (assetId: string) => assetId.split('-')[0];

/** The key a page is listed under: its path with a trailing slash; the 404 page is '/404/'. */
export const pageKey = (path: string, notFound = false) => {
  if (notFound || /^\/404(\.html)?\/?$/.test(path)) return '/404/';
  const clean = path.replace(/index\.html$/, '').replace(/\.html$/, '');
  return clean.endsWith('/') ? clean : `${clean}/`;
};

/** A page template such as '/about/*\/' as a pattern for the paths it stands for: '*' is one path segment. */
export const pagePattern = (template: string) =>
  new RegExp(`^${template.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]+')}$`);

/** Does a placement's page list include this page? '*' is every page; '/about/*\/' is one segment there. */
export const onPage = (p: Pick<Placement, 'pages'>, key: string) =>
  p.pages.some((pattern) => {
    if (pattern === '*') return true;
    if (!pattern.includes('*')) return pattern === key;
    return pagePattern(pattern).test(key);
  });

/** Everything the overlay needs for one page, as plain JSON. */
export function pageAssetMap(path: string, notFound = false) {
  const key = pageKey(path, notFound);
  const here = placements.filter((p) => onPage(p, key));
  const ids = new Set(here.flatMap((p) => p.assets));
  const used = assets.filter((a) => ids.has(a.id));
  const families = Object.fromEntries(
    direction.families.map((f) => [f.id, { name: f.name, colour: familyColours[f.id] ?? '#111827' }]),
  );
  return {
    page: key,
    open: assetMapOpen,
    checklist: '/brand-assets/',
    families,
    placements: here.map((p) => ({ ...p, global: p.pages.includes('*') })),
    assets: Object.fromEntries(
      used.map((a) => [
        a.id,
        {
          id: a.id,
          name: a.name,
          type: a.type,
          family: a.family,
          status: a.status,
          priority: a.priority,
          source: a.source,
          format: a.format,
          sizes: a.sizes,
          brief: a.brief,
          mustShow: a.mustShow,
          mustAvoid: a.mustAvoid,
          motion: a.motion ?? '',
          alt: a.alt,
          dependsOn: a.dependsOn ?? '',
        },
      ]),
    ),
  };
}

/** JSON for a script element: "<" escaped, so no string in the data can close the element early. */
export const scriptJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
