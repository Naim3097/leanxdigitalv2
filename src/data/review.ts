// Reference notes for decisions the owner still has to make. They appear only inside draft notes
// (lib/drafts.ts), never on the live site.
import { products, priceLine } from './products';
import { autopilotToConfirm } from './autopilot';

// Nexova's price as products.ts sets it (undefined once withdrawn), so the notes below follow the switch
const nexovaPrice = products.find((p) => p.slug === 'nexova')?.price;

// Competitors' own pricing pages, checked 4 November 2026 (strategy report, competitor notes).
export const priceReferences: Record<string, string> = {
  seo: 'Malaysian agencies that publish prices charge from RM 2,899 to over RM 12,000 a month for SEO.',
  'paid-advertising':
    'Agencies that publish prices charge from RM 2,800 to over RM 10,000 a month to manage ads, plus the ad spend.',
  'web-development':
    'Published website prices run from RM 3,000 to RM 6,500 at the low end, and from RM 9,997 to over RM 90,000 at specialist builders.',
};

// Draft pages, listed on /drafts/ in previews.
export const draftPages: { path: string; name: string; needs: string }[] = [
  {
    path: '/brand-assets/',
    name: 'Brand asset checklist and map',
    needs:
      'Your choice of colour direction, your answers to the open decisions, and the photos, files and permissions it lists.',
  },
  {
    path: '/online-sellers/',
    name: 'Own store growth for online sellers',
    needs: 'Your positioning decision, prices, the payment provider’s name and one case study.',
  },
  { path: '/sales-leak-audit/', name: 'Sales leak audit', needs: 'The audit’s price, turnaround and scope.' },
  { path: '/pricing/', name: 'Prices', needs: 'Starting prices for each service, with the month they were set.' },
  {
    path: '/bandar-sri-damansara/',
    name: 'Bandar Sri Damansara office page',
    needs: 'Office hours, directions, a local client story and office photos.',
  },
  {
    path: '/guides/website-traffic-no-sales/',
    name: 'Guide: website traffic but no sales',
    needs: 'An author, a title checked against keyword data, and a decision on adding a calculator.',
  },
  { path: '/about/izzad-iskandar/', name: 'Profile: Izzad Iskandar', needs: 'A headshot and a LinkedIn link.' },
  { path: '/about/muhammad-danisy/', name: 'Profile: Muhammad Danisy', needs: 'A headshot and a LinkedIn link.' },
  {
    path: '/privacy/',
    name: 'Privacy notice',
    needs:
      'Your adviser’s check against the PDPA, a contact person, what enquiries are used for, every tool that stores them, how long they are kept, the Google Analytics wording, and a Bahasa Malaysia version.',
  },
];

// Draft sections on pages that are already live, marked with a dashed box on each page.
export const draftSections: { path: string; name: string; needs: string }[] = [
  { path: '/', name: 'Home: proposed hero copy', needs: 'Your decision on the proposed sub-headline.' },
  {
    path: '/',
    name: 'Stand-in photos across the site',
    needs:
      'Your own photos for the photo spots (the brand asset checklist lists every one): the team photo first, the image for the Nexova opening, then the rest.',
  },
  {
    path: '/products/nexova/',
    name: 'Nexova: what Autopilot still waits for',
    needs: `${autopilotToConfirm.join('; ')}; and real material from one Autopilot run on your own stores, to replace the stock photos in its five steps (the AI Account Manager’s message, the plan, the images and video, the article and the approval step).`,
  },
  {
    path: '/services/paid-advertising/',
    name: 'Service pages: each Autopilot agent’s own work',
    needs:
      'Each agent’s real output from one of your own stores, for its card on the Creative agency, Paid advertising and SEO pages. Until then the live cards keep their stock photos.',
  },
  {
    path: '/work/',
    name: 'Work: drafts, checks, stories and the case studies',
    needs:
      'Whether Lean.x, a sister company, appears as a client; whether Ceritera is a client; the number of JV Auto Lube’s partner workshops; the live domains of the sites still on preview addresses (One X, Jom Kaki Motor, Saiboss); each client’s provisional story; and case studies with real figures, their dates and written permission.',
  },
  {
    path: '/services/paid-advertising/',
    name: 'Service pages: sample reports',
    needs: 'The ads and SEO reports show sample figures until a real, anonymised report can go in their place.',
  },
  { path: '/services/', name: 'Services: proposed new structure', needs: 'Your decision on renaming and splitting services.' },
  { path: '/products/', name: 'Products: merge proposal', needs: 'Your decision on keeping a separate products page.' },
  {
    path: '/products/nexova/',
    name: nexovaPrice ? 'Nexova: the head’s picture and the price' : 'Nexova: the head’s picture',
    needs: `Your OK to show nexova.my’s home page as it was on 5 December 2026 (desktop and phone) in the page head${
      nexovaPrice
        ? `; which yearly price is right, since nexova.my/pricing says RM 480 a year and this site says RM ${nexovaPrice.yearly ?? ''}; and a yes that building and previewing a store is free.`
        : '.'
    }`,
  },
  {
    path: '/services/paid-advertising/',
    name: 'Every service page: prices and results',
    needs: 'Starting prices and real case studies.',
  },
  {
    path: '/about/',
    name: 'About: LinkedIn, headshots and group note',
    needs: 'A LinkedIn company page, photos and one line on how the companies relate.',
  },
  { path: '/contact/', name: 'Contact: office hours', needs: 'Your office hours.' },
];

// Open questions about a product page, by product slug.
export const productNotes: Record<string, string> = nexovaPrice
  ? {
      nexova: `Price: this page gives the price you confirmed on 4 December 2026. It reads “${priceLine(nexovaPrice)}”. Nexova’s own pricing page (nexova.my/pricing, checked 4 December 2026) still says RM 480 a year (RM 40 a month, paid once a year) and RM 10 for the first month, so one of the two should change. The first-month offer is no longer shown here. One sentence goes further than what you told us, so it shows in previews only: “Building and previewing a store is free.” It comes from Nexova’s own pricing page. Confirm it and it goes live. The picture at the top is nexova.my’s home page as it was on 5 December 2026, desktop and phone, with only its floating Need help button left out of the capture.${
        nexovaPrice.firstMonth
          ? ` When the RM ${nexovaPrice.firstMonth} offer ends, tell us so it is removed (one line in src/data/products.ts).`
          : ''
      }`,
    }
  : {};
