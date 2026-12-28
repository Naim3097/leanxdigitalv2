// Client work: real work the team has done for clients, shown on /work/.
// Sources: the owner's portfolio (nexova-portfolio.vercel.app), its client pages read on 2 December 2026, and the
// owner's showroom (leanx-digital-showroom.vercel.app), read on 4 December 2026.
// From the portfolio only client work was taken: the clients, what was done for each, the live sites and the real
// posts. Its cover photos are stock (Unsplash) and were left out, as was everything else on that site.
// Two clients on it, The Temenggor and Katimas, were marked "Onboarding Process" with no work yet, so they are not
// here; add them when there is work to show.
// From the showroom came five more clients (MNA Dynamic Torque, BINA+, First Class Credit, Jom Kaki Motor and Saiboss
// Enterprise), a design draft made for a potential client (Ceritera), BYKI's live site and the One X site, each with the showroom's own captures of the live
// site (src/assets/work/sites/) and the logo from the client's site. Jom Kaki Motor's and First Class Credit's
// captures were retaken from their live sites on 4 December 2026, of their hero sections, at the owner's request (the
// desktop at 1440 x 900, the phone at 390 x 844, both at twice the pixels). One X's were taken on 5 December 2026
// from the address the owner gave (onex-jet.vercel.app/ms), the showroom's having shown an older version: its hero
// as a visitor first sees it once the opening promo is closed (desktop 1440 x 900, phone 390 x 844 at twice the pixels). Its other projects are not clients: Mission X
// (an unofficial MIHAS game), Nexova and DISCOVA (Lean X Digital's own products). The showroom states no results,
// and none are stated here: its product figures (branch counts, prices, sizes) stay out too.
// The images are in src/assets/work/<client>/ (posts), src/assets/work/sites/ and src/assets/work/logos/. A logo is
// kept as a square tile, the logo on one of the client's colours, which scripts/client-marks.mjs turns into the white
// mark the client lists use. Two tiles are not the whole logo: Saiboss's keeps its name and leaves out the trucks
// drawn above it, which blur into a smudge at a mark's size, and Ceritera's, as no logo was sent, has its name set in
// the site's typeface.
//
// A client shows on the live site once it is `draft: false`. The owner cleared every portfolio client but Lean.x on
// 4 December 2026, and asked the same day for the showroom's clients to be added: they are live. Ceritera turned
// out to be a potential client (the owner, 24 December 2026), so it shows only as a design draft with the website work. A new client starts as `draft: true` (previews only,
// lib/drafts.ts) until the owner confirms the client is happy to appear on leanxdigital.io. More clients will follow
// from the owner.
//
// Every client also has a provisional `story`, written on 4 December 2026 from its brief, the work and its site. The
// stories show only in previews, each under its client, until the owner confirms them: no figures, results or
// quotes are in them, and none should be added without the client's say.
//
// On 24 December 2026 the owner added three clients and the work done for each: ROUANG (brand kit, website, social
// media posts, Meta ads, Google Ads and SEO), Lubov (Meta ads and a landing page, for laser hair removal) and 31 Cafe &
// Collectibles (a landing page, brand kit, photography and social media management). Their screenshots were taken
// from their live sites that day (desktop 1440 x 900, phone 390 x 844 at twice the pixels), and each logo was captured
// from the site's own header and set on a tile in the site's colour. They have no posts here yet. The same day the
// owner asked for Ceritera and SXAN (the simulator in MNA Dynamic Torque's entry), both from the showroom, to show
// with the website work as design drafts: `designDraft` labels them so wherever they show. The owner then confirmed
// MNA Dynamic Torque as a client and said Ceritera was only a potential client, so Ceritera is also `unlisted`: it
// stays off the work page and out of the client lists and counts, and shows only among the website page's design drafts.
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
  /** Websites the team built that are live today, on the client's own address (never a preview address such as
   * vercel.app: until a site moves to its own domain, it has no link here, and its screenshots still show). The one
   * exception is an address the owner gives as the client's site: One X's, on 4 December 2026. */
  sites?: { label: string; url: string }[];
  /** The logo tile, in src/assets/work/logos/. */
  logo: string;
  /** A dark tone taken from the client's own colours (the main colour of their posts or site), behind their work
   * on the work page. Live-site screenshots, if any, are src/assets/work/sites/<slug>-desktop.jpg (1440 x 900)
   * and <slug>-phone.jpg (780 x 1688). */
  tone?: string;
  /** Real pieces of the work, in the order to show them: files in src/assets/work/<slug>/. */
  samples: { file: string; alt: string }[];
  /** Short videos the team made, each shown by a frame of it (src/assets/work/<slug>/) in a phone, linking to where it
   * is posted. The frame is cut from the video, never drawn over. */
  videos?: { file: string; alt: string; url: string }[];
  /** Shown only in previews until the owner confirms the client agreed to appear here. */
  draft: boolean;
  /** Work shown as a design draft: designed and built by our team, but not a finished site. It is labelled "Design
   * draft" wherever it shows, and the website page lists it apart from the live sites. */
  designDraft?: boolean;
  /** Kept off the work page and out of the client lists and counts (the logo bands and the number of clients), for
   * work that was not a client's, such as a design draft made for a potential client. It shows only with the website
   * work. */
  unlisted?: boolean;
  /** For the owner: what to check or supply for this client. Shown in previews only. */
  check?: string;
  /** A provisional story for the owner to confirm, in two or three short paragraphs: where the client was, what we
   * built and why, and what it gives them now. Written from the brief, the work and the live site only, with no
   * figures, results or quotes. Shown in previews only, under the client's work. */
  story?: string[];
  /** ISO date this entry last changed. */
  updated: string;
}

// Only file names here: the images themselves are loaded only by the pages that show them (lib/client-images.ts),
// so nothing else in the build, such as the menu, pulls them in.
const pic = (path: string) => path;
/** Posts are numbered 1, 2, 3... in src/assets/work/<slug>/, in the order of their descriptions. */
const posts = (slug: string, alts: string[]) => alts.map((alt, i) => ({ file: `${slug}/${i + 1}.jpg`, alt }));

const read = '2026-12-02';
const showroom = '2026-12-04';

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
    story: [
      'Tropicor Foods makes seasonings, sauces and fruit ingredients for kitchens and food manufacturers. To grow in retail and food service, it needed a brand buyers recognise wherever they meet it.',
      'We made the brand and its packaging, and built the website and product catalogue in the same look. Our team also runs its social media and Meta ads, with posts about the products and how kitchens use them.',
      'Today a buyer meets the same Tropicor on a pack, in a post and on the website. They can browse the range before asking for a quote.',
    ],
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
    story: [
      'AceTeam Networks supplies networking, security and server products to companies, from vendors such as Juniper, Infoblox, HPE and Netskope. It needed a new website, and marketing that reaches the people who buy IT infrastructure.',
      'We built the new site at aceit.asia and work on its SEO. Our team makes the posts and marketing materials for each vendor’s products, and runs the ads on Meta, Google and LinkedIn.',
      'AceTeam now presents every vendor in one look, from its website to its ads.',
    ],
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
    story: [
      'Enfrasys is an IT services company that works with Microsoft tools such as Microsoft 365 Copilot. Its posts and printed materials needed one consistent look for the business buyers who read them.',
      'We run its social media and make the content: posts on AI and Copilot at work, plus banners, newsletters and buntings.',
      'Every piece now looks like it comes from the same company, online or in print.',
    ],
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
    story: [
      'Payright helps businesses take payments, through payment links and the methods Malaysians use. It needed a brand people recognise, and a voice that stays the same from post to post.',
      'We made the brand identity, then the content in it: posts on getting set up, getting paid and selling with a payment link. Our team runs its social media.',
      'Payright now sounds like one company in every post, with one look to match.',
    ],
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
    sites: [{ label: 'bykiofficial.com', url: 'https://www.bykiofficial.com/' }],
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
    story: [
      'BYKI turns the data from a car’s OBD2 port into a health report any driver can read. It needed a brand, the app itself and a website to explain it.',
      'We made the brand and built the app, the website at bykiofficial.com and the system the business runs on. The web app connects to a small reader over Bluetooth. It shows a health score, live data and trouble codes in plain words, with a WhatsApp link to book a repair. Our team also makes its posts in Bahasa Malaysia and works on its SEO.',
      'Drivers can now check their car’s health from a phone browser, and BYKI has one look from its app to its posts.',
    ],
    updated: showroom,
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
    story: [
      'JV Auto Lube supplies gearbox lubricants and treatments, and works with partner workshops in towns across Malaysia. Each workshop needed local ads, and the brand needed every one of them to look and sound the same.',
      'We make one set of posts and Meta ads in Bahasa Malaysia, then a version for each partner workshop that names its town. Landing pages give the ads a place to send people.',
      'Each partner workshop now has its own local ads, in the same JV Auto Lube look as the rest.',
    ],
    updated: '2026-12-04',
  },
  {
    slug: 'one-x-transmission',
    client: 'One X Transmission',
    industry: 'Automotive: gearbox specialist',
    // Worded as what One X asked for: on the Web development page it sits under “Sites we built, live today”
    need: 'Marketing and a website to win more local gearbox jobs, and proper systems to run the workshop.',
    work: [
      'Brand identity',
      'Website',
      'Campaign landing page',
      'Business operations system',
      'Social media management',
      'Meta ads',
      'Google Ads',
      'SEO',
      'Google Business Profile',
    ],
    services: ['creative-agency', 'paid-advertising', 'seo', 'web-development'],
    // The owner gave this address as One X's website on 4 December 2026
    sites: [{ label: 'onex-jet.vercel.app', url: 'https://onex-jet.vercel.app/ms' }],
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
      'The site links to the address you gave on 4 December 2026, onex-jet.vercel.app/ms, and its screenshots were taken there on 5 December 2026, after closing the promo that opens over it. It is a preview address: send One X’s own domain when the site moves, and the link follows. The site linked here before, www.specialistbmw.com, is branded BMW Specialist Malaysia and does not name One X, so it is no longer linked. The other domain your portfolio listed, onextransmission.com, is parked and for sale.',
    story: [
      'One X Transmission repairs CVT and automatic gearboxes in Shah Alam. It wanted more local gearbox jobs, and proper systems to run the workshop behind them.',
      'We made the brand and built a website in Bahasa Malaysia and English around one idea: diagnosis first. Every repair starts from the real cause. A seasonal promotion got its own landing page, with a tie-in to BYKI’s OBD2 reader. Our team runs its social media, Meta and Google ads, SEO and Google Business Profile. We also built the system the workshop runs on.',
      'One X now tells the same story wherever a driver finds it, from an ad or its Google listing to the website.',
    ],
    updated: '2026-12-05',
  },
  {
    slug: 'zakat-selangor',
    client: 'Zakat Selangor',
    industry: 'Zakat institution',
    need: 'Short videos for its TikTok that show a visit to its counters as friendly and easy.',
    work: ['Short-form video', 'TikTok content'],
    services: ['creative-agency'],
    logo: pic('logos/zakat-selangor.png'),
    tone: '#0b2a55',
    samples: [],
    videos: [
      {
        file: 'zakat-selangor/video-1.jpg',
        alt: 'Zakat Selangor TikTok video in Bahasa Malaysia: a counter staff member on a Friday',
        url: 'https://www.tiktok.com/@zakatselangor/video/7686407486701767944',
      },
      {
        file: 'zakat-selangor/video-2.jpg',
        alt: 'Zakat Selangor TikTok video in Bahasa Malaysia: staff and visitor greet each other warmly',
        url: 'https://www.tiktok.com/@zakatselangor/video/7695696503007890695',
      },
    ],
    draft: false,
    check:
      'Added on your word of 4 December 2026 that Zakat Selangor is a client, with the two TikTok videos you sent. The brief line is our reading of the videos: correct it if their brief was different. Each video shows as a frame cut from it, the second cut above its caption to leave out a door sticker with a number. Send more videos from their account if you want them here.',
    story: [
      'Lembaga Zakat Selangor collects and distributes zakat in Selangor. On TikTok it speaks to the public in short, light videos in Bahasa Malaysia.',
      'We made short videos for its account: everyday moments at its counters, told as quick point-of-view sketches with the caption on screen. Each ends with an invitation to come by or ask.',
      'Its counters now come across on TikTok as friendly places to bring a question about zakat.',
    ],
    updated: '2026-12-04',
  },
  {
    slug: 'rouang',
    client: 'ROUANG',
    industry: 'Design-led construction',
    need: 'A brand, a website and marketing that reach people planning a renovation or a new build.',
    work: ['Brand kit', 'Website', 'Social media posts', 'Meta ads', 'Google Ads', 'SEO'],
    services: ['creative-agency', 'paid-advertising', 'seo', 'web-development'],
    sites: [{ label: 'rouang.com', url: 'https://www.rouang.com/' }],
    logo: pic('logos/rouang.png'),
    tone: '#141414',
    samples: [],
    draft: false,
    check:
      'Added on your word of 24 December 2026, with the work you listed. The screenshots are of rouang.com as it was that day, and the logo is from its header. The brief line is our reading of their site: correct it if their brief was different. Send some of the posts and ads we made for ROUANG, and the brand kit, to show here.',
    story: [
      'ROUANG is a design-led construction company in Kuala Lumpur and Selangor. It designs, plans and builds homes and restaurants as one process, and needed a brand and a website that show it.',
      'We made the brand kit and built the website, with its projects, how a project runs, and articles for people planning a space. Our team also makes its social media posts and runs its Meta ads, Google Ads and SEO.',
      'Someone planning a renovation can now see ROUANG’s projects, read how a job runs and send an enquiry, all on one site.',
    ],
    updated: '2026-12-24',
  },
  {
    slug: 'lubov-laser',
    client: 'Lubov Laser & Aesthetic',
    industry: 'Laser and aesthetic centre',
    need: 'Meta ads and a landing page that start WhatsApp chats about laser hair removal.',
    work: ['Meta ads', 'Landing page'],
    services: ['paid-advertising', 'web-development'],
    sites: [{ label: 'lubovlaser.online', url: 'https://www.lubovlaser.online/' }],
    logo: pic('logos/lubov-laser.png'),
    tone: '#012841',
    samples: [],
    draft: false,
    check:
      'Added on your word of 24 December 2026. You wrote Lubov Laser Hair Treatment, and the same day chose the name on their own site and logo, Lubov Laser & Aesthetic. lubovlaser.online opens their laser hair removal page, and the screenshots are of it as it was that day, the logo from its header. The brief line is our reading of the page: correct it if their brief was different. Send a few of the Meta ads we made to show here.',
    story: [
      'Lubov is a doctor-led laser and aesthetic centre for women in Mont Kiara, Kuala Lumpur. For laser hair removal, it wanted women to bring their questions to WhatsApp before booking.',
      'We built a landing page for laser hair removal and run the Meta ads that lead to it. The page answers what people ask first, about the doctor, the lasers and the offer, and its buttons open a chat on WhatsApp.',
      'A woman who sees an ad can read about the treatment and ask Lubov a question on WhatsApp, with nothing to book first.',
    ],
    updated: '2026-12-24',
  },
  {
    slug: '31-cafe',
    client: '31 Cafe & Collectibles',
    industry: 'Trading cards and collectibles',
    need: 'A brand, photos, social media and a page for the launch of its trading card café.',
    work: ['Landing page', 'Brand kit', 'Photography', 'Social media management'],
    services: ['creative-agency', 'web-development'],
    sites: [{ label: '31c.online', url: 'https://www.31c.online/' }],
    logo: pic('logos/31-cafe.png'),
    tone: '#1f1a0c',
    samples: [],
    draft: false,
    check:
      'Added on your word of 24 December 2026, with the work you listed. The screenshots are of 31c.online as it was that day, after the 12 December launch, and the logo is from its header. Their page says some of its photographs are illustrative, so tell us which photos are ours before any go here. The brief line is our reading of the page: correct it if their brief was different. Send some of the photos, posts and the brand kit we made to show here.',
    story: [
      '31 Cafe & Collectibles is a trading card shop with a café in Bandar Sri Damansara, a place to play, collect and trade. It opened its doors on 12 December 2026.',
      'We made its brand kit and photos, run its social media, and built the page for its launch day: what was on, the prizes, and how to find it.',
      'Anyone who saw a post about the launch could find everything about the day on one page, with a link to the shop online.',
    ],
    updated: '2026-12-24',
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
    story: [
      'FTECH Lightings designs lighting for industrial and commercial spaces. It needed a website that presents its lighting solutions properly.',
      'We built ftechlighting.com as an editorial site: full-width photos, its services from concept to commissioning, and a project portfolio its team updates itself.',
      'FTECH can now send a buyer one link that shows what it does and the projects behind it.',
    ],
    updated: read,
  },
  {
    slug: 'mna-dynamic-torque',
    client: 'MNA Dynamic Torque',
    industry: 'Automotive: CVT specialist',
    need: 'A way to show customers what happens inside a CVT gearbox, and what goes wrong.',
    work: ['SXAN, a 3D CVT simulator', 'Diagnostic tool'],
    services: ['web-development'],
    sites: [{ label: 'mnadynamictorque.my', url: 'https://www.mnadynamictorque.my/sim.html' }],
    logo: pic('logos/mna-dynamic-torque.png'),
    tone: '#0c2633',
    samples: [],
    draft: false,
    designDraft: true,
    check:
      'SXAN shows as a design draft, as you asked on 24 December 2026: here and on the website page, apart from the live sites. The link opens it on MNA’s own site (mnadynamictorque.my/sim.html), as your showroom does. You confirmed on 24 December 2026 that MNA Dynamic Torque is a client. Tell us when SXAN is finished, so it can lose its Design draft label.',
    story: [
      'MNA Dynamic Torque repairs and rebuilds CVT gearboxes. The belt and pulleys inside a CVT are hard to picture. MNA wanted to show customers what goes on inside, and what goes wrong.',
      'We designed and built SXAN, a 3D simulator of a steel-belt CVT that runs in the browser. A customer can shift gears, press the throttle and watch the pulleys turn, with live readings beside the model. They can add a known fault, then take the gearbox apart, cut it open or see it as a wireframe.',
      'SXAN is a design draft for now: it runs on MNA’s site, but it is not a finished tool yet.',
    ],
    updated: '2026-12-24',
  },
  {
    slug: 'bina-plus',
    client: 'BINA+',
    industry: 'Home design and build',
    need: 'A bilingual website that shows its homes and brings in quote requests.',
    work: [
      'Website in English and Bahasa Malaysia',
      'Project catalogue',
      'Quote requests',
      'Content management system',
    ],
    services: ['web-development'],
    sites: [{ label: 'binaplusdesign.my', url: 'https://www.binaplusdesign.my/' }],
    logo: pic('logos/bina-plus.png'),
    tone: '#2e1712',
    samples: [],
    draft: false,
    story: [
      'BINA+ is a design-and-build studio in Shah Alam. It plans, designs and builds homes in the Klang Valley, and needed a website in English and Bahasa Malaysia that brings in quote requests.',
      'We built binaplusdesign.my in both languages, with its packages, a catalogue of projects, financing options and a form to request a quote. Its team edits all of it in a content management system, so new projects go up without waiting for us.',
      'A family can now see BINA+’s homes, packages and financing in their own language, and ask for a quote on the same page.',
    ],
    updated: showroom,
  },
  {
    slug: 'first-class-credit',
    client: 'First Class Credit',
    industry: 'Hire purchase financing',
    need: 'A bilingual site that sets out its financing plainly and takes applications online.',
    work: ['Website in English and Bahasa Malaysia', 'Online application form', 'Content management system'],
    services: ['web-development'],
    sites: [{ label: 'firstclasscredit.com.my', url: 'https://firstclasscredit.com.my/' }],
    logo: pic('logos/first-class-credit.png'),
    tone: '#12224a',
    samples: [],
    draft: false,
    check:
      'Your showroom calls First Class Credit a licensed financier. That is their claim to make, so it is not repeated here.',
    story: [
      'First Class Credit offers hire purchase financing for motorcycles and smartphones. It wanted its rates, margins and fees set out in the open, in English and Bahasa Malaysia, with a simple way to apply.',
      'We built a site in both languages that lays out the rates and fees for each plan. A short application form, in steps, collects what’s needed for a pre-approval. Its team manages the content in a content management system.',
      'Applicants can now see what financing costs before they apply, then apply from their phone.',
    ],
    updated: showroom,
  },
  {
    slug: 'jom-kaki-motor',
    client: 'Jom Kaki Motor',
    industry: 'Automotive: motorcycle dealer',
    need: 'One place online for its bikes, gear and parts, with every enquiry going to WhatsApp.',
    work: [
      'Website',
      'Product catalogue',
      'Sell and trade-in pages',
      'Road tax and insurance renewal',
      'WhatsApp enquiries',
    ],
    services: ['web-development'],
    logo: pic('logos/jom-kaki-motor.png'),
    tone: '#36170b',
    samples: [],
    draft: false,
    check:
      'The site we built, JomKaki Rider, is live only on a preview address (jom-kaki-motor-new.vercel.app). Nothing links to it until it moves to its own domain: send it when it does. Your showroom says five branches and the site names four places, so no number is used. Their site and logo say JomKaki Rider: tell us if they would rather be listed under that name.',
    story: [
      'Jom Kaki Motor is a motorcycle dealer with branches in Kuching, Bintulu, Kuala Lumpur and Selangor. It sells new bikes, riding gear and genuine parts, and buys and trades in used bikes too.',
      'We built JomKaki Rider, its online catalogue of bikes, gear and parts, with prices and financing set out for each. Pages for selling a bike, trading one in and renewing road tax sit alongside. Every page leads to a WhatsApp chat with the sales team.',
      'A buyer can now browse the range and the financing on a phone, then ask about a bike in one message.',
    ],
    updated: showroom,
  },
  {
    slug: 'saiboss-enterprise',
    client: 'Saiboss Enterprise',
    industry: 'Waste bin rental',
    need: 'A site that gives the price of a bin up front and takes bookings on WhatsApp.',
    work: ['Website in Bahasa Malaysia', 'Instant price checker', 'WhatsApp booking'],
    services: ['web-development'],
    logo: pic('logos/saiboss-enterprise.png'),
    tone: '#16181d',
    samples: [],
    draft: false,
    check:
      'The site we built (Tong Roro) is live only on a preview address (tongrorobin.vercel.app). Nothing links to it until it moves to its own domain: send it when it does. Its mark in the client lists is the SAIBOSS name alone: the trucks in their logo blur at that size.',
    story: [
      'Saiboss Enterprise rents out roll-on roll-off bins in the Klang Valley: it brings the bin, the customer fills it, and Saiboss takes it away. It wanted a site that gives the price up front and takes bookings on WhatsApp.',
      'We built its Tong Roro site in Bahasa Malaysia. A customer picks a bin size, their area and how long they need it, sees the price at once, then books over WhatsApp.',
      'Customers can now check the price for their bin on a phone and book it in the same visit.',
    ],
    updated: showroom,
  },
  {
    slug: 'ceritera',
    client: 'Ceritera',
    industry: 'Retail: books',
    need: 'An online store for Malay books that people explore like a place.',
    work: ['3D online store', 'Online checkout (FPX, cards and DuitNow)'],
    services: ['web-development'],
    logo: pic('logos/ceritera.png'),
    tone: '#172033',
    samples: [],
    draft: false,
    designDraft: true,
    unlisted: true,
    check:
      'Ceritera was a potential client, not a client (your word of 24 December 2026), so its design draft shows only on the website page, under Design drafts: not on the work page, in the client lists or in the number of clients. The build is only on a preview address (bukku-beige.vercel.app), so nothing links to it.',
    story: [
      'Ceritera is an online store for Malay books, designed to feel like a place to explore.',
      'We built it as a 3D world in the browser, grown from an open book. Readers walk from one district to the next, pick a book off the shelf and open it, and the checkout is designed for FPX, cards and DuitNow.',
      'It is a design draft, on a preview address for now.',
    ],
    updated: '2026-12-24',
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
    story: [
      'Kalima is a corporate and retail business. It came to us to plan its ad budgets around return on ad spend: what each ringgit of advertising brings back.',
      'Our team manages its ads and sets each budget by that measure.',
    ],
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
    story: [
      'Buana Kita runs a glamping site that also hosts events. It wanted social content that shows the campsite at its best and brings bookings straight to it.',
      'We run its social media and make the content, with posts built around the stays, the setting and its events.',
      'People can now see what a stay at Buana Kita looks like before they ask about dates.',
    ],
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
    story: [
      'Lean.x is a payments company, and a sister company of Lean X Digital. While it built its payments product, it needed people to hear about it and sign up.',
      'We made its content and ran its social media, SEO, and Meta and Google ads. Our team also worked on the product itself.',
    ],
    updated: read,
  },
];

export const visibleClients = clients.filter((c) => !c.draft || showDrafts);
export const liveClients = clients.filter((c) => !c.draft);
/** The clients: the work page's chapters, the client lists and the counts (the logo bands and the number of clients).
 * Work that was not a client's (`unlisted`) shows only with the website work. */
export const listedClients = visibleClients.filter((c) => !c.unlisted);
export const liveListedClients = liveClients.filter((c) => !c.unlisted);

/** The fewest clients the home page shows in its client loop (components/ClientLoop.astro). With fewer cleared to
 * appear, the home page keeps its industries list. */
export const clientWallMin = 4;
