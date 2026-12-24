// Product facts. Everything here is shown on the site and repeated in JSON-LD
// and llms.txt, so keep it true and specific. Sources are noted per product.
// When a fact changes, edit it here and bump `updated` to the date of the change.

import { showDrafts } from '../lib/drafts';

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** One line for lists. */
  summary: string;
  /** First paragraph of the product page. Starts with "<Name> is ...". */
  definition: string;
  audience: string;
  seoTitle: string;
  metaDescription: string;
  /** Pre-filled WhatsApp text. Follows "Hi Lean X Digital! ". */
  whatsappAsk: string;
  /** The product's own website, if it has one. */
  website?: { url: string; label: string };
  /** Where to buy or sign up, when that is not the product website. */
  buy?: { url: string; label: string };
  /** Pages on the product's own site worth sending readers to. Shown under Key facts on the product
   * page, so each link says what the page is, rather than every link going to the home page. The
   * footer links to the home page only, from `website`. */
  links?: { label: string; url: string }[];
  /** schema.org SoftwareApplication category. */
  appCategory: string;
  operatingSystem?: string;
  /** Only set when the price is published. Never estimate. */
  offer?: { name: string; price: string; currency: 'MYR'; url: string };
  /** The subscription price in ringgit, once the owner has confirmed it. The home page, the product page,
   * the pricing draft and the structured data all read it from here. Nexova's own facts, cost answer and
   * description are built from nexovaPrice below: withdraw the price there, not by deleting this field. */
  price?: {
    /** The starting monthly price ("from"). */
    monthly: number;
    /** The price of one year paid up front (billed annually), never shown as a monthly figure. */
    yearly?: number;
    /** A current offer on the first month. Remove it from the product's price when the offer ends. */
    firstMonth?: number;
    /** The month the price was confirmed, as readers see it. Update it whenever the price is re-checked. */
    asOf: string;
    /** The page that publishes the price. */
    url: string;
  };
  /** What the product does, one line each. Shown as a grid on the product pages. */
  features: [string, string][];
  facts: [string, string][];
  stepsTitle: string;
  steps: string[];
  sections: { title: string; body: string[] }[];
  faqs: [string, string][];
  /** ISO date this page's content last changed. */
  updated: string;
}

export type Price = NonNullable<Product['price']>;

/** An amount in ringgit, "RM 79", with a no-break space so "RM" never ends a line on its own. */
export const rm = (amount: number | string) => `RM ${amount}`;

/** "From RM 79 a month" */
export const priceShort = (price: Price) => `From ${rm(price.monthly)} a month`;

/** The yearly option, said so it can never read as a monthly price: "or RM 480 a year, billed annually" */
export const priceYearly = (price: Price) => (price.yearly ? `or ${rm(price.yearly)} a year, billed annually` : '');

/** The price as one dated line: "From RM 79 a month, or RM 480 a year, billed annually (December 2026)". */
export const priceLine = (price: Price) =>
  [
    price.yearly ? `${priceShort(price)}, ${priceYearly(price)}` : priceShort(price),
    price.firstMonth ? `. Now ${rm(price.firstMonth)} for the first month` : '',
    ` (${price.asOf})`,
  ].join('');

// Nexova's price. From the owner on 4 December 2026: from RM 79 a month. On 21 December 2026 the owner confirmed
// RM 480 a year, billed annually, as nexova.my/pricing says, and asked that its RM 10 first month stay off this site. To show no price
// at all, set nexovaPrice to undefined. Every place that shows the price follows, this file's facts, cost answer
// and description too. (Written with `as`, so the code below still type-checks when the value is undefined.)
const nexovaPrice = {
  monthly: 79,
  yearly: 480,
  asOf: 'December 2026',
  url: 'https://www.nexova.my/pricing',
} as Price | undefined;

export const products: Product[] = [
  // Sources: nexova.my homepage (checked 2026-11-03), "no-code" as published by the co-founders, and the
  // owner (2026-11-03): auto content, auto Meta ads, auto SEO and Shopee / TikTok Shop stock sync are all
  // live. The owner (2026-12-04): Nexova Autopilot, its team of four AI agents, is ready and now does the content,
  // Meta ads and SEO work (data/autopilot.ts). The platform's approval line, "You approve every spend", is the one
  // approval stated as a fact. Price: see nexovaPrice above.
  {
    slug: 'nexova',
    name: 'Nexova',
    category: 'Self-growing store website',
    summary:
      'A store website that grows by itself: its AI team, Nexova Autopilot, makes your content, plans your Meta ads and works on your SEO.',
    definition:
      'Nexova is a self-growing store website for Malaysian online sellers. Its AI team, Nexova Autopilot, makes your ad content, plans your Facebook and Instagram ads and works on your SEO. You approve every ad spend. Smart inventory keeps your stock in sync with Shopee and TikTok Shop.',
    audience:
      'Online sellers, including those on Shopee or TikTok Shop, who want a store website of their own that brings in customers without them doing the marketing.',
    seoTitle: 'Nexova: the self-growing store website for Malaysian sellers',
    metaDescription:
      `Nexova is a store website that grows by itself, with an AI team for your content, Meta ads and SEO.${nexovaPrice ? ` ${priceShort(nexovaPrice)} (${nexovaPrice.asOf}).` : ''}`,
    whatsappAsk: 'I have a question about Nexova. Here’s my shop: ',
    website: { url: 'https://www.nexova.my/', label: 'nexova.my' },
    // Checked on nexova.my, 18 November 2026. The calculator is in Bahasa Malaysia.
    links: [
      { label: 'Shopee and TikTok Shop seller fees in Malaysia', url: 'https://www.nexova.my/shopee-tiktok-fees' },
      { label: 'Marketplace fee calculator (in Bahasa Malaysia)', url: 'https://www.nexova.my/kalkulator' },
      { label: 'Nexova pricing', url: 'https://www.nexova.my/pricing' },
    ],
    appCategory: 'BusinessApplication',
    operatingSystem: 'Web browser',
    price: nexovaPrice,
    // The first three are Autopilot's work, each named with the agent that does it (data/autopilot.ts)
    features: [
      ['Auto content', 'Autopilot’s AI Creative makes ad images, visuals and short videos from your own products.'],
      [
        'Auto Meta ads',
        'Autopilot’s AI Digital Marketer plans and sets up Facebook and Instagram ads on your own ad account. You approve every spend.',
      ],
      [
        'Auto SEO',
        'Autopilot’s AI SEO Specialist finds what shoppers search for and writes articles for your store that answer it.',
      ],
      [
        'Smart inventory',
        'Keeps your stock in sync with Shopee and TikTok Shop, so an order on one updates the others.',
      ],
      ['E-commerce CMS', 'Build and edit your store, products and pages without code.'],
      ['Start from a link', 'Paste a TikTok Shop or Shopee link, or start from your website or from scratch.'],
    ],
    facts: [
      ['Type', 'Self-growing store website (e-commerce CMS)'],
      ['Built for', 'Malaysian online sellers'],
      ['Grows itself with', 'Nexova Autopilot, a team of four AI agents'],
      ['Ad spend', 'On your own Meta ad account. You approve every spend'],
      ['Stock', 'Synced with Shopee and TikTok Shop'],
      ['Start from', 'A TikTok Shop or Shopee link, your website, or scratch'],
      ['AI', 'Built on Claude, by Anthropic'],
      ['Coding', 'None needed'],
      ...(nexovaPrice ? [['Price', priceLine(nexovaPrice)] as [string, string]] : []),
      ['Help', 'WhatsApp +60 10-764 8227'],
      ['Website', 'nexova.my'],
    ],
    stepsTitle: 'How to start with Nexova: paste a link, press Build',
    steps: [
      'Go to nexova.my.',
      'Paste a TikTok Shop product link or your Shopee shop link and press Build. No marketplace store? Start from your website or from scratch.',
      'Your store builds on screen while you watch.',
      'Sign in with a Nexova account to keep it. Then let Nexova Autopilot, its AI team, work on your content, Meta ads and SEO.',
    ],
    sections: [
      {
        title: 'What “self-growing” means',
        body: [
          'A store website only sells if people find it. Usually that takes three kinds of work: making content, running ads and doing SEO. In Nexova, that work goes to Nexova Autopilot, a team of four AI agents.',
          'The AI Creative makes images and short videos from your products. The AI Digital Marketer plans your Facebook and Instagram ads, and the AI SEO Specialist writes for search. The AI Account Manager leads them and reports to you. Self-growing doesn’t mean you lose control: you approve every ad spend.',
        ],
      },
      {
        title: 'Built from our team’s own workflows',
        body: [
          'Nexova is built by the same Lean X Digital team that runs creative work, Meta ads, Google Ads and SEO for clients. Autopilot’s agents are trained on the workflows we run for those clients. Nexova’s AI is built on Claude, Anthropic’s AI model.',
          'If you’d rather have people do the work, the same team does it for you.',
        ],
      },
      {
        title: 'Why sellers want their own website',
        body: [
          'A marketplace store sits inside someone else’s platform. Shoppers reach you through the marketplace search, with competing sellers listed next to you, under rules and fees the platform sets.',
          'With a domain you buy yourself, a website gives you an address that belongs to you. You can print it on packaging, use it in ads and send it in WhatsApp chats. On your website, nobody else’s products sit next to yours. If you also sell on a marketplace, you keep that store too.',
        ],
      },
    ],
    faqs: [
      [
        'What is Nexova?',
        'Nexova is a self-growing store website for Malaysian online sellers. Its AI team, Nexova Autopilot, makes your ad content, plans your Meta ads and works on your SEO. You approve every ad spend. Nexova also keeps your stock in sync with Shopee and TikTok Shop.',
      ],
      [
        'What does “self-growing” mean?',
        '“Self-growing” means Nexova does the work that brings customers to a store. Nexova Autopilot’s AI agents make your content, plan your Facebook and Instagram ads and work on your Google visibility. You approve every ad spend.',
      ],
      [
        'Does Nexova sync stock with Shopee and TikTok Shop?',
        'Yes. Smart inventory keeps your stock in sync with Shopee and TikTok Shop, so an order on one updates the others.',
      ],
      [
        'Do I need a Shopee or TikTok Shop store to use Nexova?',
        'No. You can build from a TikTok Shop or Shopee link, from your existing website, or from scratch.',
      ],
      ['Do I need design or coding skills?', 'No. Nexova is a no-code platform: you build and edit your store without writing code.'],
      ...(nexovaPrice
        ? [
            [
              'How much does Nexova cost?',
              `Nexova starts from ${rm(nexovaPrice.monthly)} a month.${nexovaPrice.yearly ? ` You can also pay ${rm(nexovaPrice.yearly)} for a whole year, billed annually.` : ''}${nexovaPrice.firstMonth ? ` The current offer is ${rm(nexovaPrice.firstMonth)} for the first month.` : ''} (Prices as of ${nexovaPrice.asOf}.)${showDrafts ? ' Building and previewing a store is free.' : ''}`,
            ] as [string, string],
          ]
        : []),
      [
        'What AI does Nexova use?',
        'Nexova’s AI is built on Claude, an AI model made by Anthropic.',
      ],
      [
        'How do I get help with Nexova?',
        'Message the Nexova team on WhatsApp, from the Help link on the Nexova page or from our Contact page.',
      ],
    ],
    updated: '2026-12-24',
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
