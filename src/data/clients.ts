// Client work: real work the team has done for clients, shown on /work/.
// Source: the owner's portfolio (nexova-portfolio.vercel.app), its client pages read on 2 December 2026.
// Only client work was taken from it: the clients, what was done for each, the live sites and the real
// posts. Its cover photos are stock (Unsplash) and were left out, as was everything else on that site.
// Two clients on it, The Temenggor and Katimas, were marked "Onboarding Process" with no work yet, so they are not
// here; add them when there is work to show.
// The images are in src/assets/work/<client>/ (posts) and src/assets/work/logos/.
//
// A client shows on the live site once it is `draft: false`. The owner cleared every client here but Lean.x on
// 4 December 2026. A new client starts as `draft: true` (previews only, lib/drafts.ts) until the owner confirms the
// client is happy to appear on leanxdigital.io. More clients will follow from the owner.
import { showDrafts } from '../lib/drafts';

export interface ClientWork {
  /** Used in the page anchor (/work/#tropicor-foods) and the image folder. */
  slug: string;
  client: string;
  industry: string;
  /** What they came to us for, in one line. */
  need: string;
  /** What the team did, as the portfolio lists it. */
  work: string[];
  /** Our services this work falls under, by service slug, so the work can link to those pages. */
  services: string[];
  /** Websites the team built that are live today. */
  sites?: { label: string; url: string }[];
  /** The logo tile, in src/assets/work/logos/. */
  logo: string;
  /** A dark tone taken from the client's own colours (the main colour of their posts or site), behind their work
   * on the work page. Live-site screenshots, if any, are src/assets/work/sites/<slug>-desktop.jpg (1440 x 900)
   * and <slug>-phone.jpg (780 x 1688). */
  tone?: string;
  /** Real pieces of the work, in the order to show them: files in src/assets/work/<slug>/. */
  samples: { file: string; alt: string }[];
  /** Shown only in previews until the owner confirms the client agreed to appear here. */
  draft: boolean;
  /** For the owner: what to check or supply for this client. Shown in previews only. */
  check?: string;
  /** ISO date this entry last changed. */
  updated: string;
}

// Only file names here: the images themselves are loaded only by the pages that show them (lib/client-images.ts),
// so nothing else in the build, such as the menu, pulls them in.
const pic = (path: string) => path;
/** Posts are numbered 1, 2, 3... in src/assets/work/<slug>/, in the order of their descriptions. */
const posts = (slug: string, alts: string[]) => alts.map((alt, i) => ({ file: `${slug}/${i + 1}.jpg`, alt }));

const read = '2026-12-02';

export const clients: ClientWork[] = [
  {
    slug: 'tropicor-foods',
    client: 'Tropicor Foods',
    industry: 'Food ingredients',
    need: 'A brand, packaging and a website to grow in retail and food service.',
    work: [
      'Brand identity',
      'Packaging design',
      'Website',
      'Product catalogue',
      'Social media management',
      'Content creation',
      'Meta ads',
    ],
    services: ['creative-agency', 'paid-advertising', 'web-development'],
    sites: [{ label: 'tropicorfoods.com', url: 'https://tropicorfoods.com/' }],
    logo: pic('logos/tropicor-foods.png'),
    tone: '#0f3939',
    samples: posts('tropicor-foods', [
      'Tropicor Foods post: ever wondered who makes the sambal you love?',
      'Tropicor Foods post: a myth and a fact about premixes',
      'Tropicor Foods post: garlic powder, small grain, big flavour',
      'Tropicor Foods post: welcome to Tropicor Foods',
      'Tropicor Foods post: a full flavour boost from chicken meat, spices, soy sauce, yeast extract and chicken fat',
      'Tropicor Foods post: more than a supplier, a food solutions partner',
    ]),
    draft: false,
    updated: read,
  },
  {
    slug: 'aceteam',
    client: 'AceTeam Networks',
    industry: 'IT networking and security',
    need: 'A new website, and marketing that reaches companies buying IT infrastructure.',
    work: [
      'Website',
      'SEO',
      'Social media management',
      'Content creation',
      'Marketing collaterals',
      'Meta ads',
      'Google Ads',
      'LinkedIn ads',
    ],
    services: ['creative-agency', 'paid-advertising', 'seo', 'web-development'],
    sites: [{ label: 'aceit.asia', url: 'https://aceit.asia/' }],
    logo: pic('logos/aceteam.png'),
    tone: '#17140d',
    samples: posts('aceteam', [
      'AceTeam and Infoblox post: Trinzic X6 enterprise DNS, DHCP and IPAM appliances',
      'AceTeam and Juniper post: the now way to network',
      'AceTeam post: the HPE ProLiant DL380 Gen11 server',
      'AceTeam and Juniper post: your network, AI-optimised and always in control',
      'AceTeam and Juniper post: fast, smart, effortless networking',
      'AceTeam and Netskope post: hackers evolve, so did we',
    ]),
    draft: false,
    updated: read,
  },
  {
    slug: 'enfrasys',
    client: 'Enfrasys',
    industry: 'IT services',
    need: 'One consistent look across social media and marketing materials for business buyers.',
    work: ['Social media management', 'Content creation', 'Banners, newsletters and buntings'],
    services: ['creative-agency'],
    logo: pic('logos/enfrasys.png'),
    tone: '#24395a',
    samples: posts('enfrasys', [
      'Enfrasys and Microsoft post: smarter work starts here, with Microsoft 365 Copilot',
      'Enfrasys and Microsoft post: your roadmap to AI maturity',
      'Enfrasys and Microsoft post: AI without guardrails is a business risk',
      'Enfrasys and Microsoft post: too many tools, not enough clarity',
      'Enfrasys and Microsoft post: AI only delivers value when it is part of daily work',
      'Enfrasys and Microsoft post: if Copilot only writes emails, you are missing most of it',
    ]),
    draft: false,
    updated: read,
  },
  {
    slug: 'payright',
    client: 'Payright',
    industry: 'Payments',
    need: 'A consistent, recognisable brand voice for a payments company.',
    work: ['Brand identity', 'Content creation', 'Social media management'],
    services: ['creative-agency'],
    logo: pic('logos/payright.png'),
    tone: '#184f8b',
    samples: posts('payright', [
      'Payright post: from setup to first sale in minutes',
      'Payright post: revenue starts here',
      'Payright post: one connection to the payment methods Malaysians use',
      'Payright post: that sale almost happened',
      'Payright post: your next sale is one link away',
      'Payright post: sell today, bank it tomorrow',
    ]),
    draft: false,
    updated: read,
  },
  {
    slug: 'byki',
    client: 'BYKI',
    industry: 'Car diagnostics app',
    need: 'A brand, an app and a website for a phone app that reads a car’s health.',
    work: [
      'Brand identity',
      'App development',
      'Website',
      'Business operations system',
      'SEO',
      'Social media management',
      'Content creation',
    ],
    services: ['creative-agency', 'seo', 'web-development'],
    logo: pic('logos/byki.png'),
    tone: '#083a2b',
    samples: posts('byki', [
      'BYKI post in Bahasa Malaysia: catch a problem early for RM 500, or pay RM 5,000 later',
      'BYKI post in Bahasa Malaysia: what is wrong with my car?',
      'BYKI post in Bahasa Malaysia: detect, understand and fix, with the app on a phone',
      'BYKI post in Bahasa Malaysia: with BYKI, your car has a voice',
      'BYKI post in Bahasa Malaysia: step one, plug in the OBD2 reader',
      'BYKI post in Bahasa Malaysia: the car diagnostic app in three steps',
    ]),
    draft: false,
    updated: read,
  },
  {
    slug: 'jv-auto-lube',
    client: 'JV Auto Lube',
    industry: 'Automotive: lubricants and workshops',
    need: 'One set of social content and Meta ads for its network of partner workshops.',
    work: ['Social media management', 'Content creation', 'Meta ads', 'Landing pages', 'SEO'],
    services: ['creative-agency', 'paid-advertising', 'seo', 'web-development'],
    logo: pic('logos/jv-auto-lube.png'),
    tone: '#2c1010',
    samples: posts('jv-auto-lube', [
      'JV Auto Lube partner workshop ad in Bahasa Malaysia: gearbox specialist in Kuala Terengganu',
      'JV Auto Lube ad in Bahasa Malaysia: not every gearbox problem needs an overhaul',
      'JV Auto Lube ad in Bahasa Malaysia: the best care for your CVT gearbox',
      'JV Auto Lube ad in Bahasa Malaysia: transmission treatment instead of an overhaul',
      'JV Auto Lube partner workshop ad in Bahasa Malaysia: gearbox specialist in Kuala Kedah and Alor Setar',
      'JV Auto Lube partner workshop ad in Bahasa Malaysia: gearbox specialist in Sungai Petani',
    ]),
    draft: false,
    check:
      'The portfolio says “40+ workshop panels”. The number stays off the live page until you confirm it; then it can go back into the brief.',
    updated: '2026-12-04',
  },
  {
    slug: 'one-x-transmission',
    client: 'One X Transmission',
    industry: 'Automotive: gearbox specialist',
    need: 'More local gearbox jobs, and proper systems to run the workshop.',
    work: [
      'Brand identity',
      'Website',
      'Business operations system',
      'Social media management',
      'Meta ads',
      'Google Ads',
      'SEO',
      'Google Business Profile',
    ],
    services: ['creative-agency', 'paid-advertising', 'seo', 'web-development'],
    sites: [{ label: 'specialistbmw.com', url: 'https://www.specialistbmw.com/' }],
    logo: pic('logos/one-x-transmission.png'),
    tone: '#1a1a1a',
    samples: posts('one-x-transmission', [
      'One X Transmission post in Bahasa Malaysia: a Hari Raya Haji service promotion',
      'One X Transmission post in Bahasa Malaysia: the daily service package',
      'One X Transmission greeting in Bahasa Malaysia for Hari Raya Haji',
      'One X Transmission greeting in Bahasa Malaysia for the new year 2025',
      'One X Transmission post in Bahasa Malaysia: CVT gearbox problems? Leave it to the specialists',
      'One X Transmission post in Bahasa Malaysia: is your transmission warning light on?',
    ]),
    draft: false,
    check:
      'Your portfolio lists www.specialistbmw.com for One X, so it is linked. That site is branded BMW Specialist Malaysia (Alam Impian, Shah Alam, near the Jalan Kebun of One X’s posts) and does not name One X: confirm it is theirs. The other domain listed, onextransmission.com, is parked and for sale, so it is not linked.',
    updated: read,
  },
  {
    slug: 'ftech',
    client: 'FTECH Lightings',
    industry: 'Lighting',
    need: 'A website that presents their lighting solutions properly.',
    work: ['Website'],
    services: ['web-development'],
    sites: [{ label: 'ftechlighting.com', url: 'https://www.ftechlighting.com/' }],
    logo: pic('logos/ftech.png'),
    tone: '#2c2724',
    samples: [],
    draft: false,
    updated: read,
  },
  {
    slug: 'kalima',
    client: 'Kalima',
    industry: 'Corporate and retail',
    need: 'Ad budgets planned around return on ad spend.',
    work: ['Ads management'],
    services: ['paid-advertising'],
    logo: pic('logos/kalima.png'),
    tone: '#1d1f24',
    samples: [],
    draft: false,
    check: 'The portfolio has no real images for Kalima (its photo is stock). Supply ad samples to show here.',
    updated: read,
  },
  {
    slug: 'buana-kita',
    client: 'Buana Kita',
    industry: 'Glamping and events',
    need: 'Social content that shows off the campsite and brings in direct bookings.',
    work: ['Social media management', 'Content creation'],
    services: ['creative-agency'],
    logo: pic('logos/buana-kita.png'),
    tone: '#1f2a1c',
    samples: [],
    draft: false,
    check: 'The portfolio shows only stock photos for Buana Kita. Supply real posts to show here.',
    updated: read,
  },
  {
    slug: 'lean-x',
    client: 'Lean.x',
    industry: 'Fintech',
    need: 'Awareness and sign-ups while it built its payments product.',
    work: [
      'Social media management',
      'Content creation',
      'Product development',
      'SEO',
      'Meta ads',
      'Google Ads',
    ],
    services: ['creative-agency', 'paid-advertising', 'seo', 'web-development'],
    logo: pic('logos/lean-x.png'),
    tone: '#251f17',
    samples: posts('lean-x', ['Lean.x greeting for the month of Ramadan', 'Lean.x post for Isra and Mikraj']),
    draft: true,
    check:
      'Lean.x is a sister company. Its other posts promote Nexova, one with an old free offer, so only these two are shown. Decide whether Lean.x appears as a client at all.',
    updated: read,
  },
];

export const visibleClients = clients.filter((c) => !c.draft || showDrafts);
export const liveClients = clients.filter((c) => !c.draft);

/** The fewest clients the home page shows in its client loop (components/ClientLoop.astro). With fewer cleared to
 * appear, the home page keeps its industries list. */
export const clientWallMin = 4;
