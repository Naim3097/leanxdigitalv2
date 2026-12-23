import type { APIRoute } from 'astro';
import { allPages, staticPages } from '../data/pages';
import { site, absoluteUrl } from '../data/site';
import { hasPublicFile } from '../lib/files';
import { articlePath, liveArticles } from '../lib/insights';

// Hand-built so <lastmod> is the real date each page changed, not the build date.
// Google ignores priority and changefreq, so they are left out.
// Bing asks for a full date and time, so each date is given at midnight Malaysian time.
const at = (date: string) => `${date}T00:00:00+08:00`;

export const GET: APIRoute = async () => {
  const entries = allPages.map((p) => ({ loc: absoluteUrl(p.path), lastmod: at(p.updated) }));
  // The Insights page and its articles, once there are any: the page changes when its newest article does
  const articles = await liveArticles();
  if (articles.length > 0) {
    const newest = articles.map((a) => a.data.updated).sort().at(-1)!;
    entries.push({ loc: absoluteUrl('/insights/'), lastmod: at(newest) });
    for (const a of articles) entries.push({ loc: absoluteUrl(articlePath(a)), lastmod: at(a.data.updated) });
  }
  if (hasPublicFile(site.companyProfilePdf)) {
    entries.push({ loc: absoluteUrl(site.companyProfilePdf), lastmod: at(staticPages[0].updated) });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) => `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
