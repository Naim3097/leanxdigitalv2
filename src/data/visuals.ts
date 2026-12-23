// The site's photos, by spot. Today they are free stock photos (Unsplash licence) standing in until the brand's own
// photos, screenshots and renders exist; the brand asset checklist (/brand-assets/, in previews) says what each
// spot should become. The files are in src/assets/visuals/ and are drawn by components/Visual.astro.
//
// To replace one: save the new file in src/assets/visuals/ under the same name (2400 px wide or more for the
// full-width spots, the Nexova opening and the service cards; about 2000 px for the rest; the build makes AVIF and
// WebP in the sizes each spot needs), set `standIn` to false, delete `credit`, and check
// `position` so every crop keeps the subject in view. The photos are decorative: the words beside each one carry
// the meaning, so none needs alt text.

import { focusServices } from './focus-services';

export interface VisualEntry {
  /** File name in src/assets/visuals/. */
  file: string;
  /** What the picture shows, for the owner and the checklist. */
  shows: string;
  /** CSS object-position of the subject, so crops keep it in view. `positionNarrow` is for phones. */
  position?: string;
  positionNarrow?: string;
  /** A stock photo holding the spot until the brand's own asset exists. */
  standIn: boolean;
  /** Where a stand-in came from. The Unsplash licence needs no credit; it is kept so each one can be traced. */
  credit?: { name: string; photo: string };
  /** Where a picture that is not a stock photo came from (the owner's own images). */
  source?: string;
}

const unsplash = (name: string, slug: string) => ({
  name,
  photo: `https://unsplash.com/photos/${slug}`,
});

export const visuals = {
  'ways-nexova': {
    file: 'ways-nexova.jpg',
    shows: 'The Earth from space with a glowing blue rim, on deep navy space',
    // The Nexova cards on About, /services/ and the Web development page (the home's Two ways card has its own)
    position: '78% 22%',
    positionNarrow: '62% 42%',
    standIn: true,
    credit: unsplash('Javier Miranda', 'a-view-of-the-earth-from-space-Jn2EaLLYZfY'),
  },
  'two-ways-nexova': {
    file: 'two-ways-nexova.jpg',
    shows: 'Nexo, Nexova’s astronaut, waving beside the lit edge of a planet, over a glowing horizon',
    // Nexo and the small moon stay in the band at every width, above the fade into the card
    position: '70% 40%',
    positionNarrow: '72% 40%',
    standIn: false,
    source: 'The owner’s own image, 4 December 2026',
  },
  'ways-team': {
    file: 'ways-team.jpg',
    shows: 'The team as four astronauts in hoodies on bean bags in a space-station lounge, a planet in the sky',
    // The sky was trimmed above them, so the four sit in the band above the fade into the card. Aimed right of
    // centre, so the right one's raised hand stays in the card on tablets, where the twin cards are narrow
    position: '78% 40%',
    positionNarrow: '78% 40%',
    standIn: false,
    source: 'The owner’s own image, 4 December 2026',
  },
  'path-content': {
    file: 'path-content.jpg',
    shows: 'A phone open on a brand’s social profile among floating cards: a video, a type and colour card, a post and its reach',
    position: '50% 50%',
    standIn: false,
    source: 'The owner’s own image, 4 December 2026',
  },
  'path-click': {
    file: 'path-click.jpg',
    shows: 'A laptop on a Google search with a sponsored result, between floating Ad and Search cards',
    position: '50% 50%',
    standIn: false,
    source: 'The owner’s own image, 4 December 2026',
  },
  'path-buy': {
    file: 'path-buy.jpg',
    shows: 'Two phones: a product page with Buy Now, and a WhatsApp chat confirming the order, between Online Purchase and WhatsApp cards',
    position: '50% 50%',
    standIn: false,
    source: 'The owner’s own image, 4 December 2026',
  },
  'path-nexova': {
    file: 'path-nexova.jpg',
    shows: 'A laptop on a Nexova store dashboard among parcels, with Online Store, Meta Ads, Google Ads and WhatsApp cards around it',
    position: '50% 50%',
    standIn: false,
    source: 'The owner’s own image, 4 December 2026',
  },
  'nexova-bg': {
    file: 'nexova-bg.jpg',
    shows: 'A deep blue night sky full of stars',
    position: '50% 50%',
    standIn: true,
    credit: unsplash('Alex', 'a-night-sky-filled-with-lots-of-stars-fxrwJGMCz_g'),
  },
  // The three page heads' backgrounds (the owner's choice, 4 December 2026: stock photos that fit each page and blend
  // into what follows, in place of drawn elements). Drawn by HeadBackdrop.astro.
  'nexova-head': {
    file: 'nexova-head.jpg',
    shows: 'The edge of the Earth from near space: black sky, a bright blue band of atmosphere, the land below',
    // The band of atmosphere sits at 55% of the picture's height: the head lines it up with the top of nexova.my's frame
    position: '50% 55%',
    standIn: true,
    credit: unsplash('ActionVance', 'outer-space-photography-of-earth-t7EL2iG3jMc'),
  },
  'services-head': {
    file: 'services-head.jpg',
    shows: 'A bright, empty studio office: shared desks and black chairs, plants, art on white walls, tall arched windows',
    // The windows and walls behind the words, the desks low down where the head fades into the page (from tablets
    // up, the top of the photo, drawn at least 68rem tall by services/index.astro: any lower or smaller, the near
    // desk's chair backs sat behind the title)
    position: '50% 0%',
    positionNarrow: '42% 40%',
    standIn: true,
    credit: unsplash('Raj Rana', 'chairs-beside-table-zCQsBI7ZltQ'),
  },
  'work-head': {
    file: 'work-head.jpg',
    shows: 'An empty gallery under a skylight: framed works along both white walls, a wooden floor',
    position: '50% 40%',
    standIn: true,
    credit: unsplash('Yosuke Ota', 'art-gallery-with-framed-works-on-white-walls-hmLJoTdJkPQ'),
  },
  'footer-city': {
    file: 'footer-city.jpg',
    shows: 'Kuala Lumpur at night, the Petronas Towers small on the skyline under a dark sky',
    position: '50% 70%',
    positionNarrow: '52% 65%',
    standIn: true,
    credit: unsplash('Muhammad Faiz Zulkeflee', 'a-view-of-a-city-skyline-at-night-B7EmR14MNd0'),
  },
  'feature-content': {
    file: 'feature-content.jpg',
    shows: 'A phone on a tripod filming products on a shelf',
    position: '62% 45%',
    standIn: true,
    credit: unsplash('Jeroen den Otter', 'black-smartphone-on-stand-2zNwJYQ1P5k'),
  },
  'feature-meta-ads': {
    file: 'feature-meta-ads.jpg',
    shows: "Facebook's ads page on a laptop on a wooden desk",
    position: '34% 50%',
    standIn: true,
    credit: unsplash('Will Francis', 'macbook-air-on-table-r02wxT3-PYw'),
  },
  'feature-seo': {
    file: 'feature-seo.jpg',
    shows: 'A hand holding a phone open on Google search, on a dark background',
    position: '38% 50%',
    standIn: true,
    credit: unsplash('Solen Feyissa', 'smartphone-displaying-google-search-engine-UWVJaDvXW_c'),
  },
  'feature-inventory': {
    file: 'feature-inventory.jpg',
    shows: 'A seller scanning stock in a storeroom full of boxes',
    position: '66% 45%',
    standIn: true,
    credit: unsplash('Cova Software', 'man-scanning-product-in-warehouse-QyFMymchZDE'),
  },
  'feature-cms': {
    file: 'feature-cms.jpg',
    shows: 'A laptop on a white table showing a page of product photos being laid out',
    position: '55% 45%',
    standIn: true,
    credit: unsplash('QingYu', 'macbook-pro-on-white-table-r1fNqfIP8ZM'),
  },
  'feature-link': {
    file: 'feature-link.jpg',
    shows: 'A browser address bar in dark mode, suggesting TikTok Shop as the words are typed',
    position: '65% 55%',
    standIn: true,
    credit: unsplash('Zulfugar Karimov', 'google-search-bar-showing-tiktok-related-searches-8VW3oC6imJ0'),
  },
  // Nexova's Autopilot, "One job, start to finish": one photo per step of the batik example, 4:3 at the top of each
  // card (the owner's request of 5 December 2026). Scenes of the seller's side only: no screens of Autopilot or
  // Nexova, and no people who could be taken for the AI agents.
  'job-stock': {
    file: 'job-stock.jpg',
    shows: 'Batik cloths in bright prints hanging close together on a rack: new stock',
    position: '55% 50%',
    standIn: true,
    credit: unsplash('Iniizah', 'a-bunch-of-different-colored-ties-hanging-on-a-rack-UxjUPxRLs2c'),
  },
  'job-plan': {
    file: 'job-plan.jpg',
    shows: 'A planner open on a wooden desk, “Marketing Strategy” written across two days',
    position: '25% 55%',
    standIn: true,
    credit: unsplash('Walls.io', 'a-planner-with-a-pen-on-top-of-it-SVSv55PttQk'),
  },
  'job-create': {
    file: 'job-create.jpg',
    shows: 'A maker photographing her own work, a dress on a form, with her phone in a bright studio',
    position: '55% 50%',
    standIn: true,
    credit: unsplash('Vitaly Gariev', 'a-fashion-designer-takes-a-picture-of-her-work-JEeb_GY-p9g'),
  },
  'job-write': {
    file: 'job-write.jpg',
    shows: 'Hands typing on a laptop at a wooden table, the screen turned away',
    position: '40% 50%',
    standIn: true,
    credit: unsplash('Vitaly Gariev', 'hands-typing-on-a-laptop-computer-keyboard-AnB0zwEeuYU'),
  },
  'job-approve': {
    file: 'job-approve.jpg',
    shows: 'A hand tapping a phone held in the other, its screen out of view',
    position: '70% 50%',
    standIn: true,
    credit: unsplash('NordWood Themes', 'person-holding-white-android-smartphone-in-white-shirt-q8U1YgBaRQk'),
  },
  'ads-feed-creative': {
    file: 'ads-feed-creative.jpg',
    shows: 'A perfume bottle under a yellow arch, square, like an ad creative in a feed (no words or logo)',
    position: '50% 50%',
    standIn: true,
    credit: unsplash('Aditya Saxena', 'a-bottle-of-perfume-sitting-on-top-of-a-table-06mswBeCE7Q'),
  },
  'sellers-head': {
    file: 'sellers-head.jpg',
    shows: 'A seller packing an order in a small studio: a parcel on a white table, wrapping paper and twine beside it',
    position: '50% 70%',
    positionNarrow: '30% 50%',
    standIn: true,
    credit: unsplash('Bench Accounting', 'person-holding-cardboard-box-on-table-MGaFENpDCsw'),
  },
  'sellers-marketplace': {
    file: 'sellers-marketplace.jpg',
    shows: 'A marketplace app on a phone: a grid of competing products with deal tags and prices',
    position: '45% 45%',
    standIn: true,
    credit: unsplash('V H', 'person-scrolling-through-online-shopping-on-phone-Iywgu-a_eCs'),
  },
  'sellers-own-store': {
    file: 'sellers-own-store.jpg',
    shows: 'A small brand’s own online store open on a laptop (“Handcrafted. Unique. Premium.”), in English',
    position: '60% 40%',
    standIn: true,
    credit: unsplash('Rumman Amin', 'macbook-pro-turned-on-on-brown-wooden-surface-qXZ7mSns_LM'),
  },
  'contact-whatsapp': {
    file: 'contact-whatsapp.jpg',
    shows: 'A hand holding a phone with WhatsApp open on New Chat',
    position: '50% 32%',
    standIn: true,
    credit: unsplash('Dimitri Karastelev', 'person-holding-black-android-smartphone-ynJaWgrwSlM'),
  },
  office: {
    file: 'office.jpg',
    shows: 'Kuala Lumpur by day, Merdeka 118 and KL Tower over the city (until a photo of 8trium exists)',
    position: '60% 10%',
    standIn: true,
    credit: unsplash('Airlangga Jati', 'a-tall-modern-skyscraper-dominates-the-city-skyline-Hkh3GYRBGTs'),
  },
  'service-creative-agency': {
    file: 'service-creative-agency.jpg',
    shows: 'A video crew shooting in a white studio, the camera monitor in front',
    position: '50% 45%',
    positionNarrow: '44% 50%',
    standIn: true,
    credit: unsplash('Voyage Pro', 'a-camera-set-up-in-front-of-a-white-background-hRZhwtLEDfQ'),
  },
  'service-paid-advertising': {
    file: 'service-paid-advertising.jpg',
    shows: 'People side by side scrolling their phones: the audience an ad reaches',
    position: '50% 45%',
    positionNarrow: '48% 50%',
    standIn: true,
    credit: unsplash('Robin Worrall', 'person-holding-black-phone-FPt10LXK0cg'),
  },
  'service-seo': {
    file: 'service-seo.jpg',
    shows: 'Google search results on a phone, close up, the phone on the right (no figures)',
    position: '50% 30%',
    positionNarrow: '62% 50%',
    standIn: true,
    credit: unsplash('Edho Pratama', 'smartphone-showing-google-site-yeB9jDmHm6M'),
  },
  'service-web-development': {
    file: 'service-web-development.jpg',
    shows: 'A laptop with code on a bright desk, the whole machine in frame',
    position: '55% 62%',
    positionNarrow: '56% 55%',
    standIn: true,
    credit: unsplash('Christopher Gower', 'a-macbook-with-lines-of-code-on-its-screen-on-a-busy-desk-m_HRfLhgABo'),
  },
  'make-ad-posters': {
    file: 'make-ad-posters.jpg',
    shows: 'A series of printed posters for one brand on a pink wall',
    position: '55% 50%',
    standIn: true,
    credit: unsplash('avansear', 'graphic-posters-on-wall-OzPYWf4Db0c'),
  },
  'make-short-form-video': {
    file: 'make-short-form-video.jpg',
    shows: 'A phone on a ring light filming a vertical video',
    position: '50% 30%',
    standIn: true,
    credit: unsplash('Alice Godoy', 'a-cell-phone-is-hooked-up-to-a-tripod-hpa3C2xK4WU'),
  },
  'make-social-media-content': {
    file: 'make-social-media-content.jpg',
    shows: 'A hand holding up a phone open on an Instagram profile grid, in a bright room',
    position: '62% 40%',
    standIn: true,
    credit: unsplash('Georgia de Lotz', 'person-holding-white-android-smartphone-rncny1536Xs'),
  },
  'make-brand-identity': {
    file: 'make-brand-identity.jpg',
    shows: 'An unbranded stationery set: letterhead, cards and colour swatches',
    position: '50% 40%',
    standIn: true,
    credit: unsplash('Ana Cruz', 'flat-lay-photography-of-white-printer-papers-S0qh0ONK-AE'),
  },
  'make-landing-pages': {
    file: 'make-landing-pages.jpg',
    shows: 'A finished landing page on a laptop (“Build your dream website.”), a mug beside it',
    position: '15% 50%',
    standIn: true,
    credit: unsplash('Carriza Maiquez', 'a-laptop-computer-sitting-on-top-of-a-wooden-desk-RTdvy9izXvw'),
  },
  'make-photography-and-retouching': {
    file: 'make-photography-and-retouching.jpg',
    shows: 'A finished product photo: an amber dropper bottle with a blank label on a stone block',
    position: '50% 50%',
    standIn: true,
    credit: unsplash('Avtar Singh', 'amber-glass-dropper-bottle-with-blank-label-on-concrete-block-MkuwnDkT1s0'),
  },
  'make-websites': {
    file: 'make-websites.jpg',
    shows: 'An online store product page on a laptop',
    position: '52% 38%',
    standIn: true,
    credit: unsplash('Igor Miske', 'turned-on-macbook-pro-beside-gray-mug-Px3iBXV-4TU'),
  },
  'make-crm-systems': {
    file: 'make-crm-systems.jpg',
    shows: 'A board of cards by stage (to check, done, open) on a tablet at a desk',
    position: '68% 50%',
    standIn: true,
    credit: unsplash('Jakub Żerdzicki', 'tablet-project-management-board-workspace-zXA0jx1vrVk'),
  },
  'make-apps': {
    file: 'make-apps.jpg',
    shows: 'A dashboard app on a phone in front of a desk',
    position: '45% 45%',
    standIn: true,
    credit: unsplash('Balázs Kétyi', 'smartphone-displaying-environmental-data-dashboard-sScmok4Iq1o'),
  },
  'make-booking-and-lead-capture': {
    file: 'make-booking-and-lead-capture.jpg',
    shows: 'A calendar on a phone, the months laid out to choose a day (no brand)',
    position: '50% 50%',
    standIn: true,
    credit: unsplash('Behnam Norouzi', 'calendar-JpCUTk__0Vc'),
  },
  'make-tracking': {
    file: 'make-tracking.jpg',
    shows: 'Someone at a laptop with an analytics dashboard, seen from above, its figures too small to read',
    position: '58% 50%',
    standIn: true,
    credit: unsplash('Campaign Creators', 'person-using-macbook-pro-pypeCEaJeZY'),
  },
} satisfies Record<string, VisualEntry>;

export type VisualKey = keyof typeof visuals;

const keyOf = (key: string) => (key in visuals ? (key as VisualKey) : undefined);

/** The photo for a service card, by service slug ('creative-agency'). */
export const serviceVisual = (slug: string) => keyOf(`service-${slug}`);

/** The photo for any service, its parts included: a part names its own in data/focus-services.ts. */
export const servicePhoto = (slug: string) =>
  serviceVisual(slug) ?? keyOf(focusServices.find((f) => f.slug === slug)?.photo ?? '');

/** The photo for a "What we make" card, by its name ('Ad posters'). */
export const makeVisual = (name: string) => keyOf(`make-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`);

/** Stand-ins still in place, for the owner's review list. */
export const standIns = (Object.keys(visuals) as VisualKey[]).filter((k) => visuals[k].standIn);
