# leanxdigital.io

The Lean X Digital website. Astro, static output. Two small deferred scripts add motion and menu behaviour:
src/scripts/site.ts on every page (about 9 KB gzipped, most of it the Lenis momentum-scrolling library) and
src/scripts/hero.ts on the homepage (under 2 KB: the background video and the hero fade). Every page works and
reads fully without them.

How the site looks and moves, and where to change colours and type for the branding phase: [DESIGN-GUIDE.md](DESIGN-GUIDE.md).

## Commands

```bash
npm install
npm run dev        # local dev server at http://localhost:4321
npm run dev:clean  # the same, with every draft hidden (no draft bar, notes or pages), as visitors see it
npm run dev:assets # drafts hidden, with the brand asset map open (see "Brand assets" in DESIGN-GUIDE.md)
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
npm run check      # type-check
npm run indexnow   # after a deploy: tell Bing/IndexNow engines the pages changed (it refuses unless the live site serves this build's key file and sitemap, and every page answers there)
```

Needs Node 22.23.4 or newer (Astro 7's minimum). On Vercel, `engines.node` in package.json overrides
the Node.js version in Project Settings.

The `overrides` block in package.json pins `fflate` to 0.7.5. satori pins 0.7.3, which has a security
advisory (GHSA-px8p-9vwx-vf98). Remove the override once satori ships a fixed version and `npm audit`
stays clean without it.

## Editing content

All copy and facts live in `src/data/`. See [CONTENT-GUIDE.md](CONTENT-GUIDE.md) before writing anything.

- `site.ts`: company facts, services, socials. Optional fields (legal name, SSM number, founding year,
  team) appear on the site once filled in.
- `products.ts`: one entry per product. Adding an entry creates its page, share image, sitemap and
  llms.txt entries.
- `services.ts`: one entry per done-for-you service (creative agency, paid advertising, SEO,
  websites/CRM/apps), plus the team shown on the About page. Works the same way.
- `pages.ts`: last-updated dates for the home, products, services, about and contact pages.

## Measuring enquiries

People enquire by WhatsApp, phone or email, so those links are what the site measures.

- **A reference in every WhatsApp message to us.** Each pre-filled message to our own number names the page
  it was sent from, for example "(Ref: SEO)", or "(Ref: CONTACT-SEO)" for a service asked about from another
  page. The codes are in `PAGE_REFS` in `src/data/site.ts`: add a line for every new page. A page that is
  not listed gets the first words of its address, after `CASE` for a case study or `TEAM` for a profile.
  The sender sees the reference and can delete it, so counts from it are a floor, not a total.
- **A `contact_click` event** for every tap on a link to our own WhatsApp number, phone or email
  (`src/scripts/site.ts`), with the page, the kind of link, where it sat on the page and the reference.
  The Nexova support line on the Contact page is a different number: its message has no reference and
  its taps are not counted. The event is sent only when Google Analytics is loaded. `ga4Id` in
  `src/data/site.ts` holds the measurement ID carried over from the old site, and Google's tag loads only
  on the public domain, www.leanxdigital.io. Previews and the vercel.app address load and send nothing,
  so counting starts on the day the domain moves. Publish the privacy notice (a draft in
  `src/pages/privacy/`) with that move.
  Before the move, register `placement` and `ref` in Google Analytics as event-scoped custom
  dimensions (Admin, then Custom definitions; the event parameter is the same word). Until that is done,
  reports count `contact_click` and show its page, but not where the link sat or the reference, and
  Google says a new dimension takes 24 to 48 hours to appear. The kind of link is sent as `method`, which
  Analytics already has as its Method dimension: register it the same way only if that comes up empty.

## What gets generated

| URL | Source |
| --- | --- |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts`, real `lastmod` dates from the data files |
| `/robots.txt` | `src/pages/robots.txt.ts`, allows all search and AI crawlers |
| `/llms.txt` | `src/pages/llms.txt.ts`, plain-text summary for AI tools |
| `/og/*.png` | `src/pages/og/[slug].png.ts`, 1200×630 share images rendered at build time: one per product, service and company page (About, Contact, Products, Services), and a default. The ones for Nexova's page and for /products/ (while Nexova is the only product) show Nexova's blue logo in place of the title |
| `/favicon.ico`, `/icon-*.png`, `/apple-touch-icon.png` | `src/pages/` image endpoints |
| JSON-LD on every page | `src/lib/schema.ts` |

## Deploy

Vercel builds this with `npm run build` and serves `dist/` (see `vercel.json`).
The canonical host is `https://www.leanxdigital.io`, and the bare domain redirects to it.

After every build, `integrations/prune-unused-images.mjs` deletes the images in `dist/_astro/` that no page uses.
Client work and stand-in photos are imported in bulk, so without it the live build would also publish client
posts, logos and screenshots that are still drafts (unlinked, but on the server).

The company profile PDF is linked only if `public/LEANX-DIGITAL-Company-Profile.pdf` exists. Copy the
file there to keep the old download link working.

Before launch: the Neue Montreal font files in `src/assets/fonts/` are marked "Demo / Trial". Buy a
commercial licence from Pangram Pangram and swap in the licensed files (DESIGN-GUIDE.md, Typography).
