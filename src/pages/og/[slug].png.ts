import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../data/site';
import { products } from '../../data/products';
import { allServices, serviceName } from '../../data/services';
import { topics } from '../../data/topics';
import { visibleArticles } from '../../lib/insights';
import { listOf } from '../../lib/text';
import { ogImage, brandImage } from '../../lib/images';

// One 1200x630 share image per product, service (its parts included), company page and Insights article, plus
// /og/default.png for the rest (the home page and the 404).

// Company pages: each image repeats that page's own heading and opening line, so keep them in step
// with the page. A page listed here sets image="/og/<key>.png" on its layout.
const pages: Record<string, { eyebrow: string; headline: string; sub: string }> = {
  about: {
    eyebrow: 'About',
    headline: site.name,
    sub: `A business solutions technology company in ${site.address.city}. We turn traffic into sales with marketing, technology and automation that work as one system.`,
  },
  contact: {
    eyebrow: 'Contact',
    headline: `Contact ${site.name}`,
    sub: `WhatsApp or call ${site.phoneDisplay}. We reply in English or Bahasa Malaysia.`,
  },
  products: {
    eyebrow: 'Products',
    headline: listOf(products.map((x) => x.name)),
    sub: `${site.name} makes ${listOf(products.map((x) => x.name))}, a store website that grows by itself.`,
  },
  services: {
    eyebrow: 'Services',
    headline: 'Digital marketing and business technology services',
    sub: 'We do the digital marketing that brings people to you. Then we build the websites, CRM and automation that turn them into customers.',
  },
  insights: {
    eyebrow: 'Insights',
    headline: 'Straight answers before you spend',
    sub: 'What marketing, websites and systems cost in Malaysia, how to choose who does the work, and what to check first.',
  },
};

// An article's image has its file's name after this, so it can never take a page's or a service's address
const ARTICLE = 'insights-';

export const getStaticPaths: GetStaticPaths = async () => [
  { params: { slug: 'default' } },
  ...Object.keys(pages).map((slug) => ({ params: { slug } })),
  ...products.map((p) => ({ params: { slug: p.slug } })),
  ...allServices.map((s) => ({ params: { slug: s.slug } })),
  ...(await visibleArticles()).map((a) => ({ params: { slug: `${ARTICLE}${a.id}` } })),
];

// Nexova's own logo (blue, the card is white) stands in for its name wherever the headline is that name alone
const nexovaLogo = () => brandImage('src/assets/brand/nexova-blue.png', 96);
const onlyNexova = products.length === 1 && products[0].slug === 'nexova';

export const GET: APIRoute = async ({ params }) => {
  const p = products.find((x) => x.slug === params.slug);
  const s = allServices.find((x) => x.slug === params.slug);
  const a = params.slug?.startsWith(ARTICLE)
    ? (await visibleArticles()).find((x) => x.id === params.slug?.slice(ARTICLE.length))
    : undefined;
  const png = a
    ? await ogImage({
        eyebrow: topics[a.data.topic].name,
        headline: a.data.title,
        sub: `${site.name} Insights`,
        footLeft: 'leanxdigital.io',
        footRight: 'Kuala Lumpur, Malaysia',
      })
    : p
    ? await ogImage({
        eyebrow: p.category,
        headline: p.name,
        headlineImage: p.slug === 'nexova' ? await nexovaLogo() : undefined,
        sub: p.summary,
        footLeft: `A ${site.name} product`,
        footRight: p.website?.label ?? 'leanxdigital.io',
      })
    : s
      ? await ogImage({
          eyebrow: s.category,
          headline: serviceName(s),
          sub: s.summary,
          footLeft: `A ${site.name} service`,
          footRight: 'leanxdigital.io',
        })
      : params.slug && pages[params.slug]
        ? await ogImage({
            ...pages[params.slug],
            headlineImage: params.slug === 'products' && onlyNexova ? await nexovaLogo() : undefined,
            footLeft: 'leanxdigital.io',
            footRight: 'Kuala Lumpur, Malaysia',
          })
        : await ogImage({
          eyebrow: 'Business solutions technology · Kuala Lumpur',
          headline: site.tagline,
          sub: `${listOf(products.map((x) => x.name))}, the store website that grows by itself. And a team for creative, ads, SEO and development.`,
          footLeft: 'leanxdigital.io',
          footRight: 'Kuala Lumpur, Malaysia',
        });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
