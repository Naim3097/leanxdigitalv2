// Done-for-you services, run by the Lean X Digital team. The site speaks as the company:
// services carry no personal names. The team is introduced once, on the About page.
// Everything here appears on the site and in JSON-LD and llms.txt, so keep it true and current.
// When a fact changes, edit it here and bump `updated` to the date of the change.
import { whatsappLink, pageRef, withRef } from './site';
import { showDrafts } from '../lib/drafts';
import { focusServices } from './focus-services';

export interface Person {
  /** Used in URLs and JSON-LD ids. */
  slug: string;
  name: string;
  fullName: string;
  role: string;
  /** What they handle at Lean X Digital, in a few words. */
  focus: string;
  bio: string;
  knowsAbout: string[];
  sameAs?: string[];
  /** A real headshot in /public, e.g. '/team/izzad-iskandar.jpg'. Square, at least 800 px. */
  photo?: string;
  /** Their own site, mentioned once on the About page. Keep these mentions to a minimum. */
  ownSite?: { brand: string; url: string; disclaimer: string };
  /** ISO date this person's own page last changed. */
  updated: string;
}

/** A section that explains something: paragraphs, then, where they help, short points or a table. */
export interface Explainer {
  title: string;
  body: string[];
  points?: [string, string][];
  table?: { label: string; head: string[]; rows: string[][]; note?: string };
}

export interface Service {
  slug: string;
  name: string;
  /** The page's H1, where it should say more than the name: the words people search for. Menus and cards keep the name. */
  heading?: string;
  /** The service this one is a part of, by slug. Parts have pages of their own (data/focus-services.ts). */
  parent?: string;
  /** For menus, lists and breadcrumbs, where the full name runs long: "Google Ads". */
  menu?: string;
  /** For running text and lists, where commas in the name would confuse. */
  short: string;
  category: string;
  serviceType: string;
  /** One line for lists. */
  summary: string;
  /** First paragraph of the service page. Starts with "<Name> is ...". */
  definition: string;
  audience: string;
  seoTitle: string;
  metaDescription: string;
  /** Pre-filled WhatsApp text. Follows "Hi Lean X Digital! ". */
  whatsappAsk: string;
  /** The Nexova feature that does this work automatically, if there is one. */
  automated?: {
    feature: string;
    text: string;
    /** The card's title, where "Nexova’s <feature>" reads wrong. */
    title?: string;
  };
  facts: [string, string][];
  includesTitle: string;
  includes: [string, string][];
  stepsTitle: string;
  steps: string[];
  sections: Explainer[];
  faqs: [string, string][];
  /** The heading over the questions, where "Questions about <name>" reads wrong. */
  faqTitle?: string;
  /** Starting price, only once decided. Never estimate. e.g. { from: 'RM 2,500', per: 'month', asOf: 'November 2026' } */
  pricing?: { from: string; per: string; asOf: string };
  /** ISO date this page's content last changed. */
  updated: string;
}

// The team, shown on the About page only. Numbers in the bios are as the two have
// published them (checked 2026-11-03). Keep them the same everywhere.
export const people: Person[] = [
  {
    slug: 'izzad-iskandar',
    name: 'Izzad Iskandar',
    fullName: 'Izzad Iskandar Hidzir',
    role: 'Meta creative ads strategist, co-founder of Nexova',
    focus: 'Creative and Meta ads',
    bio: 'Trained in architecture, with more than six years in brand identity, UI/UX, editorial design and video. Has co-led over RM\u00a02.5 million in sales and directed creative for up to 30 client accounts at once.',
    knowsAbout: [
      'Meta ads',
      'Facebook advertising',
      'Instagram advertising',
      'Ad creative',
      'Brand identity',
      'Short-form video',
      'UI/UX design',
      'Art direction',
    ],
    sameAs: ['https://www.instagram.com/byizzadiskandar/'],
    ownSite: {
      brand: 'FacebookAds.my',
      url: 'https://facebookads.my/',
      disclaimer: 'FacebookAds.my is not affiliated with Meta Platforms, Inc.',
    },
    updated: '2026-11-17',
  },
  {
    slug: 'muhammad-danisy',
    name: 'Muhammad Danisy',
    fullName: 'Muhammad Danisy Bin Amaludin',
    role: 'Google Ads and performance marketing strategist, co-founder of Nexova',
    focus: 'Google Ads, SEO and development',
    bio: 'More than five years in performance marketing across Malaysia and Singapore. Has managed over RM\u00a0300,000 in ad spend and handled up to 30 client accounts at a time.',
    knowsAbout: [
      'Google Ads',
      'Keyword research',
      'Search engine optimisation',
      'Google Analytics 4',
      'Google Tag Manager',
      'Landing pages',
      'Conversion rate optimisation',
      'Lead generation',
    ],
    ownSite: {
      brand: 'GoogleAdsAgency.my',
      url: 'https://www.googleadsagency.com.my/',
      disclaimer: 'GoogleAdsAgency.my is not affiliated with Google LLC.',
    },
    updated: '2026-11-17',
  },
];

/** A strategist's own profile page needs a real photo and a LinkedIn link before it goes live. */
export const profileReady = (m: Person) =>
  Boolean(m.photo && m.sameAs?.some((u) => u.includes('linkedin.com')));

/** Profile pages are built in previews as drafts, and in production once ready. */
export const hasProfilePage = (m: Person) => showDrafts || profileReady(m);

/** WhatsApp link to the company number, pre-filled for this service and marked with the page it is on
 * (see pageRef in site.ts). Pass the current page's path when the link sits on another page. */
export const whatsappUrl = (s: Service, fromPath?: string) => {
  const own = pageRef(`/services/${s.slug}/`);
  const here = fromPath ? pageRef(fromPath) : own;
  return whatsappLink(withRef(`Hi Lean X Digital! ${s.whatsappAsk}`, here === own ? own : `${here}-${own}`));
};

export const services: Service[] = [
  {
    slug: 'creative-agency',
    name: 'Creative agency',
    short: 'creative work',
    category: 'Ad creative and brand',
    serviceType: 'Ad creative, social media content, brand identity and video',
    summary: 'Ad posters, short videos, social content and brand identity, made for Malaysian audiences.',
    definition:
      'Lean X Digital’s creative agency makes ad posters, short videos, social media content and brand identity for Malaysian businesses.',
    audience:
      'Businesses that need ads and social posts people stop scrolling for, or a brand that looks the same everywhere it appears.',
    seoTitle: 'Creative agency Malaysia: ads, video, branding',
    metaDescription:
      'Lean X Digital’s creative agency makes ad posters, short videos, product photos and brand identity for Malaysian businesses, in English and Bahasa Malaysia.',
    whatsappAsk: 'I’m interested in your creative services. Here’s my business: ',
    faqTitle: 'Questions about our creative agency',
    automated: {
      feature: 'AI Creative',
      text: 'Nexova’s AI Creative makes ad images, visuals and short videos from your own products, following the workflows our creative team runs for clients. It is one of four AI agents in Nexova Autopilot.',
    },
    facts: [
      ['Service', 'Ad creative, social content, video and brand identity'],
      ['Formats', 'Posters, Reels, carousels, stories, brand kits'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Automated version', 'Nexova Autopilot’s AI Creative'],
    ],
    includesTitle: 'What we make',
    includes: [
      ['Ad posters', 'Static ads for Facebook and Instagram, sized for each placement.'],
      ['Short-form video', 'Reels and short videos for ads and organic posts.'],
      ['Social media content', 'Carousels, stories and posts that match your brand.'],
      ['Brand identity', 'Logo, colours, type and the rules for using them.'],
      ['Landing pages', 'UI/UX design for the page an ad sends people to.'],
      ['Photography and retouching', 'Product and lifestyle photos, edited for ads.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      'Message us on WhatsApp with your business and a link to your page or website.',
      'Our creative team looks at your brand and your current content, and suggests what to make.',
      'We agree the work and the price with you before we start.',
      'We make the content and hand it over, ready to post or run as ads.',
    ],
    sections: [],
    faqs: [
      [
        'What does the creative agency make?',
        'Ad posters, short videos and Reels, social media posts, brand identity, landing page designs and product photography.',
      ],
      [
        'How much does creative work cost?',
        'It depends on what you need. We agree the scope and price with you before any work starts.',
      ],
      [
        'Can I make content myself instead?',
        'Yes. If you sell products online, you can have Nexova’s AI Creative make ad images, visuals and short videos from your own products.',
      ],
    ],
    updated: '2026-12-18',
  },

  {
    slug: 'paid-advertising',
    name: 'Paid advertising',
    short: 'paid advertising',
    category: 'Google Ads and Meta ads',
    serviceType: 'Google Ads and Facebook and Instagram (Meta) ads management',
    summary: 'Google Ads and Facebook and Instagram ads, planned, run and measured for you.',
    definition:
      'Lean X Digital’s paid advertising service plans, runs and fixes Google Ads and Meta ads (Facebook and Instagram ads) for Malaysian businesses. Each platform has its own specialist on our team.',
    audience:
      'Malaysian businesses that already run ads, are about to start, or are spending on ads without knowing what comes back.',
    seoTitle: 'Paid ads and performance marketing in Malaysia',
    metaDescription:
      'Google Ads, Meta ads or both? Lean X Digital plans and runs paid ads for Malaysian businesses, with a specialist for each platform and a budget you agree first.',
    whatsappAsk: 'I’d like help with my ads. Here’s my business: ',
    automated: {
      feature: 'AI Digital Marketer',
      text: 'Nexova’s AI Digital Marketer helps you plan, set up and improve your Meta ads on your own ad account. It follows the workflows our team runs for clients. You approve every spend. It is one of four AI agents in Nexova Autopilot.',
    },
    facts: [
      ['Service', 'Google Ads and Meta ads management'],
      ['Platforms', 'Google, Facebook and Instagram'],
      ['Specialists', 'One for Google Ads, one for Meta ads'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Automated version', 'Nexova Autopilot’s AI Digital Marketer'],
    ],
    includesTitle: 'What we look after',
    includes: [
      ['Campaign setup', 'Account structure, settings and launch checklists.'],
      ['Keyword research', 'Google search terms worth paying for in the Malaysian market.'],
      ['Targeting', 'Who sees your Meta ads, by location, age, interests and behaviour.'],
      ['Ad copy and creative', 'Headlines, posters and videos that earn the click.'],
      ['Bidding and budget', 'Where the money goes, and the bidding strategy that fits your goal.'],
      ['Landing pages and funnel', 'Why visitors do or don’t become leads and sales.'],
      ['Analytics and tracking', 'Whether conversions, such as leads and sales, are measured correctly.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      'Message us with your website and the platform you want: Facebook and Instagram, Google, or both.',
      'Our specialist for that platform looks at your current ads or website.',
      'We agree the plan, your ad budget and our fee before anything runs.',
      'We set up and run the campaigns, and show you what each one brings in.',
    ],
    sections: [
      {
        title: 'Google Ads or Meta ads?',
        body: [
          'Google Ads reach people who are already searching for what you sell. Meta ads reach people on Facebook and Instagram before they search, based on who they are and what they’re interested in.',
          'Many businesses run both: one for the search, one for the scroll. If you’re not sure where to start, ask us and we’ll tell you which fits.',
        ],
      },
      {
        title: 'What is Google Ads?',
        body: [
          'Google Ads is Google’s advertising platform. Your search ads can appear when someone searches for the terms you bid on. For most search campaigns, you pay only when someone clicks. The same account can also run ads on YouTube, Google Maps, Gmail and Google’s partner websites.',
        ],
      },
      {
        title: 'What are Meta ads?',
        body: [
          'Meta ads are paid ads on Facebook, Instagram, Messenger and Meta’s Audience Network, all run from Meta Ads Manager. An ad can send people to your website, to a form, or straight into a WhatsApp chat.',
        ],
      },
      {
        title: 'What is performance marketing?',
        body: [
          'Performance marketing is advertising you judge by what it brings in: enquiries, bookings and sales, not how many people saw it. That’s how we report on paid ads. Each campaign is shown against what it brought in.',
          'On a small budget, start with one platform and do it properly. If people already search for what you sell, that’s usually Google. If they need to see it before they want it, that’s usually Meta.',
        ],
      },
    ],
    faqs: [
      [
        'Do you run both Google Ads and Facebook ads?',
        'Yes. Our team has a specialist for each platform.',
      ],
      [
        'Do I need to be running ads already?',
        'No. Send us your website or page, even if you’re only thinking about ads.',
      ],
      [
        'How much do you charge for paid ads?',
        'There are two parts: your ad budget, which goes to the ad platform, and our fee. We agree both with you before anything runs.',
      ],
      [
        'Should I start with Google Ads or Meta ads?',
        'If people already search for what you sell, start with Google Ads. If they need to see it before they know they want it, start with Meta ads. On a small budget, pick one and do it properly before adding the other.',
      ],
      [
        'Whose name should the ad account be in?',
        'Your business’s. Ask whoever runs your ads, us included, to work inside an account you own. Then the account and its history stay with you if you ever change supplier.',
      ],
    ],
    updated: '2026-12-18',
  },

  {
    slug: 'seo',
    name: 'Search engine optimisation',
    heading: 'SEO services',
    short: 'SEO',
    category: 'Organic search',
    serviceType: 'Search engine optimisation (SEO) audit, strategy and tracking',
    summary: 'SEO so customers find you on Google without paying per click.',
    definition:
      'Lean X Digital’s search engine optimisation (SEO) service works on getting your website found in Google’s unpaid results for the searches your customers make.',
    audience:
      'Businesses whose website gets little traffic from Google, or that rely on ads and want customers who arrive without a cost per click.',
    seoTitle: 'SEO services in Malaysia',
    metaDescription:
      'SEO services for Malaysian businesses: rankings, on-page fixes, keyword research and tracking in Search Console and GA4, with the scope and price agreed first.',
    whatsappAsk: 'I’d like help with my SEO. Here’s my website: ',
    faqTitle: 'Questions about SEO',
    automated: {
      feature: 'AI SEO Specialist',
      text: 'Nexova’s AI SEO Specialist finds what shoppers search for, plans your content and writes the articles that answer it. It follows the workflows our team runs for clients. It is one of four AI agents in Nexova Autopilot.',
    },
    facts: [
      ['Service', 'SEO audits, strategy and tracking'],
      ['Tools', 'Google Search Console and GA4'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Automated version', 'Nexova Autopilot’s AI SEO Specialist'],
    ],
    includesTitle: 'What we look after',
    includes: [
      ['Rankings', 'Where your pages appear on Google today, and for which searches.'],
      ['On-page issues', 'Titles, headings, content and links that hold a page back.'],
      ['Keyword research', 'The searches your customers in Malaysia actually type.'],
      ['Traffic', 'Where your visitors come from and where they leave.'],
      ['Search Console and GA4', 'Setup and tracking so you can see what is working.'],
      ['SEO strategy', 'What to fix first, and which pages to build next.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      'Send us your website link on WhatsApp.',
      'We check your rankings, pages and traffic.',
      'We agree what to fix first, and the price, before we start.',
      'We do the work and track the results in Search Console and GA4.',
    ],
    sections: [
      {
        title: 'What is SEO?',
        body: [
          'Search engine optimisation is the work of getting a website to show up in Google’s unpaid results. You don’t pay per click. But results take longer to build than ads, so many businesses run Google Ads while their SEO catches up.',
        ],
      },
    ],
    faqs: [
      [
        'How long does SEO take to work?',
        'It takes months. Ads can bring visitors the day they go live, while SEO builds up over time. We tell you what to fix first, so the early work counts.',
      ],
      [
        'How much do you charge for SEO?',
        'It depends on the size of the site and what it needs. We agree the scope and price with you before any work starts.',
      ],
      [
        'Do you sell SEO packages?',
        'Not fixed ones. We look at your site first, then agree what to fix and the price before anything starts. If you’re comparing SEO packages from others, ask what gets done each month, and how you’ll see whether it worked.',
      ],
      [
        'How do I choose an SEO agency in Malaysia?',
        'Ask what they will change on your site in the first month, and how you’ll see the result in Search Console. Ask for a client’s site and check it on Google yourself. And walk away from anyone who guarantees first place: Google says nobody can.',
      ],
      [
        'What do you need from me?',
        'A link to your website. Access to Google Search Console or GA4 helps if you have it.',
      ],
    ],
    updated: '2026-12-24',
  },

  {
    slug: 'web-development',
    name: 'Websites, CRM and apps',
    heading: 'Website design and development',
    short: 'development',
    category: 'Development',
    serviceType: 'Website, landing page, CRM and app development',
    summary: 'Websites, landing pages, CRM systems and apps, built around how you sell.',
    definition:
      'Lean X Digital designs and builds websites for Malaysian businesses, and the landing pages, CRM systems and apps that go with them. It is run by the same team that builds Nexova.',
    audience:
      'Businesses whose website doesn’t turn visitors into enquiries, or who track leads and customers in spreadsheets and chat threads.',
    seoTitle: 'Website design and development in Malaysia',
    metaDescription:
      'Websites designed and built for Malaysian businesses, in English and Bahasa Malaysia, with tracking set up from day one. See sites we built that are live today.',
    whatsappAsk: 'I’d like to talk about a website, CRM or app. Here’s my business: ',
    facts: [
      ['Service', 'Websites, landing pages, CRM systems and apps'],
      ['Tracking', 'GA4 and Google Tag Manager'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Ready-made option', 'Nexova, for online stores'],
    ],
    includesTitle: 'What we build',
    includes: [
      ['Websites', 'Company websites and online stores.'],
      ['Landing pages', 'Pages built for one ad campaign, made to turn visitors into leads.'],
      ['CRM systems', 'Your leads, customers and follow-ups in one place, instead of spreadsheets and chat threads.'],
      ['Apps', 'Apps for your staff or your customers, built around how your business works.'],
      ['Booking and lead capture', 'Forms, booking systems and WhatsApp hand-offs.'],
      ['Tracking', 'GA4 and Google Tag Manager set up from the start.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp what you need, with a link to your current website if you have one.',
      'We agree the scope and price with you before we start.',
      'We build it and set up tracking.',
      'We hand it over and show you how to run it.',
    ],
    sections: [
      {
        title: 'For online stores, start with Nexova',
        body: [
          'If you need an online store, Nexova may already do it. It’s a store website that grows by itself: its AI team, Nexova Autopilot, makes your content, plans your Meta ads and works on your SEO. We build to order for anything Nexova doesn’t cover.',
        ],
      },
    ],
    faqs: [
      [
        'How much do you charge for a website?',
        'It depends on what it needs to do. We agree the scope and price with you before any work starts.',
      ],
      [
        'Can I update the website myself?',
        'Yes, if you want to. We can build in an editor for text, photos and new pages. BINA+ and First Class Credit both edit their own sites this way.',
      ],
      [
        'Can the website be in English and Bahasa Malaysia?',
        'Yes. The sites we built for BINA+ and First Class Credit are in both languages.',
      ],
      [
        'Who should own the domain?',
        'Your business, registered in the company’s name, with a login you hold yourself. Ask that of any web developer, us included.',
      ],
      [
        'Do you build online stores?',
        'Yes. For most online sellers we suggest Nexova, our own self-growing store website. For anything Nexova doesn’t cover, we build to order.',
      ],
    ],
    updated: '2026-12-24',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/* ---------- The four services and their parts ----------
   The four above are the menu, the home page and /services/. Each part of one that people search for by name
   (Google Ads, social media management, CRM...) has a page of its own, in data/focus-services.ts. */
export const allServices: Service[] = [...services, ...focusServices];
export const findService = (slug: string) => allServices.find((s) => s.slug === slug);
export const partsOf = (slug: string) => focusServices.filter((f) => f.parent === slug);
export const servicePath = (s: Service) => `/services/${s.slug}/`;
/** The short name where there is one. */
export const serviceName = (s: Service) => s.menu ?? s.name;
