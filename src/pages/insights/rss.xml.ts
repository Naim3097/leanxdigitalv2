import type { APIRoute } from 'astro';
import { site, absoluteUrl } from '../../data/site';
import { articlePath, liveArticles } from '../../lib/insights';
import { topics } from '../../data/topics';

// The feed for the Insights articles (RSS 2.0): feed readers, Bing and some AI tools use it to find new ones.
const xml = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (day: string) => new Date(`${day}T00:00:00+08:00`).toUTCString();

export const GET: APIRoute = async () => {
  const articles = await liveArticles();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${xml(`${site.name} Insights`)}</title>
  <link>${absoluteUrl('/insights/')}</link>
  <atom:link href="${absoluteUrl('/insights/rss.xml')}" rel="self" type="application/rss+xml" />
  <description>Plain answers for Malaysian business owners on marketing, websites and systems.</description>
  <language>en-my</language>
${articles
  .map(
    (a) => `  <item>
    <title>${xml(a.data.title)}</title>
    <link>${absoluteUrl(articlePath(a))}</link>
    <guid isPermaLink="true">${absoluteUrl(articlePath(a))}</guid>
    <pubDate>${rfc822(a.data.published)}</pubDate>
    <category>${xml(topics[a.data.topic].name)}</category>
    <description>${xml(a.data.description)}</description>
  </item>`,
  )
  .join('\n')}
</channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
