// Single source of truth for company facts. Every page, the JSON-LD,
// llms.txt and the sitemap read from here, so a change here updates all of them.
// Optional fields render only when filled in. Leave them empty rather than guessing.

export const site = {
  name: 'Lean X Digital',
  alternateNames: ['leanx digital', 'LeanX Digital', 'lean.x digital'],
  // Company record, from the SSM company profile dated 19 August 2026 (supplied by the owner).
  // Registered company name
  legalName: 'Leanx Digital Sdn. Bhd.' as string,
  // SSM registration number
  registrationNumber: '202301025430 (1519353-T)' as string,
  // Year the company started: incorporated on 5 July 2023
  foundingDate: '2023' as string,

  url: 'https://www.leanxdigital.io',
  locale: 'en-MY',
  ogLocale: 'en_MY',
  tagline: 'We turn traffic into sales.',
  description:
    'Lean X Digital is a business solutions technology company in Kuala Lumpur, Malaysia. It helps businesses turn traffic into sales through one connected system of marketing, technology, automation and business solutions. It makes Nexova, a self-growing store website. Its team does creative work, paid advertising and SEO, and builds websites, CRM systems and apps.',

  email: 'sales@nexovadigital.com',
  phone: '+601133095095',
  phoneDisplay: '+60 11-3309 5095',

  // The business address on the SSM company profile (19 August 2026), written the way the site has always
  // written it. This is the one address to use everywhere: here, the Google Business Profiles, LinkedIn
  // and Facebook. Unit 11, Level 21, Tower 2 is a different office and is not ours.
  address: {
    street: '8trium, M1-13A-08, Tower 1, Jalan Cempaka SD 12/5',
    area: 'Bandar Sri Damansara',
    postcode: '52200',
    city: 'Kuala Lumpur',
    region: 'Wilayah Persekutuan Kuala Lumpur',
    country: 'MY',
    countryName: 'Malaysia',
  },
  // 8trium as OpenStreetMap places it (checked 18 December 2026); Google asks for at least five decimals
  geo: { lat: 3.19775, lng: 101.60964 },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=8trium+Tower+1+Bandar+Sri+Damansara+Kuala+Lumpur',
  languages: ['English', 'Malay'],
  // Office hours, shown on the Contact page and in the structured data once filled in.
  // e.g. [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }]
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  // Typical project price range for the structured data, e.g. 'RM 1,500 to RM 10,000'.
  priceRange: '' as string,
  // Google Analytics 4 measurement ID. This is the one the old site at www.leanxdigital.io already uses
  // (read from its public HTML, November 2026). Google's tag loads only on the public domain
  // (layouts/Base.astro), so previews and the vercel.app address send nothing, and counting carries on
  // from the day the domain moves. Publish the privacy notice (src/pages/privacy/) with that move: its
  // wording about analytics and cookies follows this setting. Empty means no analytics anywhere.
  ga4Id: 'G-DQ8WYSRVC6' as string,
  // Meta (Facebook) domain verification code, carried over from the old site's home page so the
  // verification in Meta Business does not lapse when the domain moves. Printed on the home page only.
  metaDomainVerification: '8ze6arn1yn3bbfbzr75axc66f7g34b' as string,

  // Public profiles of this company only. Do not list sister companies here.
  // Empty ones are left out everywhere.
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61553581582150',
    instagram: 'https://www.instagram.com/leanxdigitalmy/',
    // Company page, e.g. 'https://www.linkedin.com/company/leanxdigital/'
    linkedin: '' as string,
  },

  // Put the PDF in /public with this exact name to keep the old link working.
  companyProfilePdf: '/LEANX-DIGITAL-Company-Profile.pdf',

  // Real people only, with their real roles. Shown on the About page when filled in.
  // e.g. { name: 'Aisyah Rahman', role: 'Founder', url: 'https://www.linkedin.com/in/...' }
  team: [] as { name: string; role: string; url?: string }[],

  industries: [
    'Automotive',
    'Education',
    'Property',
    'Technology',
    'Food and beverage',
    'Professional services',
    'Healthcare',
    'Manufacturing',
    'Retail',
    'Finance',
  ],

  knowsAbout: [
    'Digital marketing',
    'Ad creative',
    'Social media content',
    'Brand identity',
    'Google Ads',
    'Pay-per-click advertising',
    'Meta ads',
    'Facebook advertising',
    'Instagram advertising',
    'Search engine optimisation',
    'Website development',
    'Landing pages',
    'CRM development',
    'App development',
    'E-commerce',
    'Inventory management',
  ],
} as const;

export const fullAddress = [
  site.address.street,
  site.address.area,
  `${site.address.postcode} ${site.address.city}`,
  site.address.countryName,
].join(', ');

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

/** A WhatsApp link to the company number with a message ready to send. */
export const whatsappLink = (text: string) =>
  `https://wa.me/${site.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;

/* ---------- Which page an enquiry came from ----------
   A wa.me link carries a number and a message, and nothing else: no referrer reaches the chat. So every
   pre-filled message to the company number names the page it was sent from with a short reference, for
   example "(Ref: SEO)". The sender sees it and can delete it. A service asked about from another page
   gets both, for example "(Ref: CONTACT-SEO)". Add a line here for every new page; a page that is not
   listed falls back to the first whole words of its address (see pageRef). */
const PAGE_REFS: Record<string, string> = {
  '/': 'HOME',
  '/about/': 'ABOUT',
  '/contact/': 'CONTACT',
  '/products/': 'PRODUCTS',
  '/products/nexova/': 'NEXOVA',
  '/services/': 'SERVICES',
  '/services/creative-agency/': 'CREATIVE',
  '/services/paid-advertising/': 'ADS',
  '/services/seo/': 'SEO',
  '/services/web-development/': 'WEB',
  '/services/google-ads/': 'GOOGLE-ADS',
  '/services/facebook-ads/': 'META-ADS',
  '/services/lead-generation/': 'LEADS',
  '/services/social-media-management/': 'SOCIAL',
  '/services/landing-pages/': 'LANDING',
  '/services/ecommerce/': 'ECOMMERCE',
  '/services/crm/': 'CRM',
  '/services/automation/': 'AUTOMATION',
  '/services/ai-solutions/': 'AI',
  '/insights/': 'INSIGHTS',
  '/pricing/': 'PRICES',
  '/sales-leak-audit/': 'AUDIT',
  '/online-sellers/': 'SELLERS',
  '/bandar-sri-damansara/': 'LOCAL',
  '/work/': 'WORK',
  '/work/online-seller-own-store/': 'CASE-STORE',
  '/work/google-ads-enquiries/': 'CASE-GOOGLE',
  '/about/izzad-iskandar/': 'TEAM-IZZAD',
  '/about/muhammad-danisy/': 'TEAM-DANISY',
  '/privacy/': 'PRIVACY',
};

// Case studies and team profiles are made from the data files, so a new one can go live without anyone
// opening this file. An unlisted page in these sections still gets a clear reference: this word first.
const SECTION_REFS: Record<string, string> = { work: 'CASE', about: 'TEAM', insights: 'READ' };

export const pageRef = (path: string) => {
  const clean = path.replace(/\.html$/, '');
  const key = clean.endsWith('/') ? clean : `${clean}/`;
  if (PAGE_REFS[key]) return PAGE_REFS[key];
  // Not listed: whole words from the last part of the address, up to 16 characters. A word is only ever
  // cut when it is longer than that by itself.
  const parts = key.split('/').filter(Boolean);
  const words = (parts.pop() ?? '')
    .toUpperCase()
    .split(/[^A-Z0-9]+/)
    .filter(Boolean);
  let ref = (words[0] ?? 'SITE').slice(0, 16);
  for (const w of words.slice(1)) {
    if (ref.length + 1 + w.length > 16) break;
    ref += `-${w}`;
  }
  // The section word goes in front of those 16 characters, so it never pushes a word out
  const section = SECTION_REFS[parts[0] ?? ''];
  return section ? `${section}-${ref}` : ref;
};

/** Puts the reference before the message's last sentence, which is the blank the sender fills in. */
export const withRef = (text: string, ref: string) => {
  const tag = `(Ref: ${ref}) `;
  const body = text.trimEnd();
  // The last sentence break of any kind: a full stop, a question mark or an exclamation mark
  const i = Math.max(body.lastIndexOf('. '), body.lastIndexOf('! '), body.lastIndexOf('? '));
  return i < 0 ? `${body} ${tag}` : `${text.slice(0, i + 2)}${tag}${text.slice(i + 2)}`;
};

const generalAsk = 'I’d like to ask about working with you. Here’s my business: ';

/** The general WhatsApp link for a page: the usual message, marked with that page's reference. */
export const whatsappFor = (path: string, ask: string = generalAsk) =>
  whatsappLink(withRef(`Hi Lean X Digital! ${ask}`, pageRef(path)));

/** "<title> | Lean X Digital", unless that runs past 65 characters, where Google cuts titles short. */
export const pageTitle = (title: string) => {
  const full = `${title} | ${site.name}`;
  return full.length <= 65 ? full : title;
};

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00+08:00').toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kuala_Lumpur',
  });
