// The Insights articles (src/content/insights/), ready for the pages that list them. Drafts show in previews only.
import { getCollection, type CollectionEntry } from 'astro:content';
import { showDrafts } from './drafts';

export type Article = CollectionEntry<'insights'>;

export const articlePath = (a: Article) => `/insights/${a.id}/`;

const newestFirst = (a: Article, b: Article) =>
  Number(b.data.featured) - Number(a.data.featured) ||
  b.data.published.localeCompare(a.data.published) ||
  a.data.title.localeCompare(b.data.title);

/** Articles a visitor can see here: all of them in previews, the finished ones on the live site. */
export const visibleArticles = async (): Promise<Article[]> =>
  (await getCollection('insights', ({ data }) => showDrafts || !data.draft)).sort(newestFirst);

/** Finished articles only, for the sitemap, the feed and llms.txt. */
export const liveArticles = async (): Promise<Article[]> =>
  (await getCollection('insights', ({ data }) => !data.draft)).sort(newestFirst);

/** The articles that support a service: those that name it first, then those that name it at all. */
export const articlesFor = async (service: string, limit = 3): Promise<Article[]> => {
  const rank = (a: Article) => a.data.services.indexOf(service);
  return (await visibleArticles())
    .filter((a) => rank(a) >= 0)
    .sort((a, b) => Math.min(rank(a), 1) - Math.min(rank(b), 1))
    .slice(0, limit);
};

/** More to read after an article: the same topic first, then the same services, then the newest. */
export const relatedTo = async (article: Article, limit = 3): Promise<Article[]> => {
  const score = (a: Article) =>
    (a.data.topic === article.data.topic ? 2 : 0) +
    a.data.services.filter((s) => article.data.services.includes(s)).length;
  return (await visibleArticles())
    .filter((a) => a.id !== article.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
};

/** Reading time at 220 words a minute, from the Markdown without its tables' rules and link addresses. */
export const minutesToRead = (a: Article) => {
  const text = [a.data.lede, a.data.answer, a.body ?? '', ...a.data.faqs.flat()]
    .join(' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_|>\-[\]]/g, ' ');
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
};
