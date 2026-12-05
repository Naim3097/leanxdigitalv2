import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../data/site';
import { products } from '../../data/products';
import { services } from '../../data/services';
import { listOf } from '../../lib/text';
import { ogImage, brandImage } from '../../lib/images';

// One 1200x630 share image per product, service and company page, plus /og/default.png for the rest
// (the home page and the 404).

// Company pages: each image repeats that page's own heading and opening line, so keep them in step
// with the page. A page listed here sets image="/og/<key>.png" on its layout.
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const pages: Record<string, { eyebrow: string; headline: string; sub: string }> = {
  about: {
    eyebrow: 'About',
    headline: site.name,
    sub: `A business solutions tech company that specialises in turning traffic into sales. Our office is in ${site.address.area}, ${site.address.city}. We make ${products[0].name}, and our team does the same work for you.`,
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
    headline: 'Our team does the work',
    sub: `${cap(listOf(services.map((x) => x.short)))}, from the same people who build ${products[0].name}.`,
  },
};

export const getStaticPaths: GetStaticPaths = () => [
  { params: { slug: 'default' } },
  ...Object.keys(pages).map((slug) => ({ params: { slug } })),
  ...products.map((p) => ({ params: { slug: p.slug } })),
  ...services.map((s) => ({ params: { slug: s.slug } })),
];

// Nexova's own logo (blue, the card is white) stands in for its name wherever the headline is that name alone
const nexovaLogo = () => brandImage('src/assets/brand/nexova-blue.png', 96);
const onlyNexova = products.length === 1 && products[0].slug === 'nexova';

export const GET: APIRoute = async ({ params }) => {
  const p = products.find((x) => x.slug === params.slug);
  const s = services.find((x) => x.slug === params.slug);
  const png = p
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
          headline: s.name,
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
          eyebrow: 'Business solutions tech · Kuala Lumpur',
          headline: site.tagline,
          sub: `${listOf(products.map((x) => x.name))}, the store website that grows by itself. And a team for creative, ads, SEO and development.`,
          footLeft: 'leanxdigital.io',
          footRight: 'Kuala Lumpur, Malaysia',
        });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
