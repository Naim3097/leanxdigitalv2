// The parts of our services that people search for by name, each with a page of its own at /services/<slug>/:
// Google Ads, Meta ads, social media management, landing pages and the rest. Each belongs to one of the four services
// in services.ts (`parent`), which links to it, and it links back.
//
// One search, one page: before adding a part, check that no other page already answers the same search, or the two
// will compete with each other on Google. Everything here appears on the site, in JSON-LD and in llms.txt, so keep it
// true and current, and bump `updated` when the words change.
import type { IconName } from '../components/Icon.astro';
import type { ClientPick } from '../components/ClientCards.astro';
import type { Service } from './services';
import { products, rm } from './products';

export interface FocusService extends Service {
  /** The service it belongs to, by slug. */
  parent: string;
  /** The short name, for menus, cards and breadcrumbs. */
  menu: string;
  /** Its photo, by name in data/visuals.ts. */
  photo: string;
  /** One icon for each of `includes`, in the same order. */
  icons: IconName[];
  /** Clients we have done this for, and what we did (data/clients.ts is the source for every line). */
  proof?: { title: string; text: string; picks: ClientPick[] };
  /** Services that go well with it, by slug, for the foot of the page. */
  related: string[];
}

const updated = '2026-12-18';

// Nexova's price as these pages say it, from data/products.ts, so it changes or goes with the one there
const nexovaPrice = products[0].price;
const nexovaFrom = nexovaPrice ? `from ${rm(nexovaPrice.monthly)} a month` : 'a monthly subscription';
const nexovaDated = nexovaPrice ? `${nexovaFrom} (${nexovaPrice.asOf})` : nexovaFrom;

export const focusServices: FocusService[] = [
  /* ---------- Paid advertising ---------- */
  {
    slug: 'google-ads',
    parent: 'paid-advertising',
    name: 'Google Ads management',
    menu: 'Google Ads',
    short: 'Google Ads',
    category: 'Search engine marketing (SEM)',
    serviceType: 'Google Ads management and search engine marketing (SEM)',
    photo: 'feature-seo',
    summary: 'Search ads that put you in front of people already looking for what you sell.',
    definition:
      'Lean X Digital’s Google Ads service plans, runs and fixes Google Ads for Malaysian businesses, from choosing the searches worth paying for to counting the enquiries each one brings in.',
    audience:
      'Businesses whose customers search before they buy, such as repairs, clinics, contractors, suppliers to other companies, and anything people need today.',
    seoTitle: 'Google Ads management in Malaysia (SEM)',
    metaDescription:
      'Google Ads run for you in Malaysia: keyword research, search campaigns, landing page checks and tracking for calls and WhatsApp enquiries. Price agreed first.',
    whatsappAsk: 'I’d like help with Google Ads. Here’s my website: ',
    faqTitle: 'Questions about Google Ads',
    facts: [
      ['Service', 'Google Ads management, also called SEM'],
      ['Campaigns', 'Search, Performance Max and YouTube'],
      ['Specialist', 'Google Ads has its own specialist on our team'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'Your ad budget plus our fee, both agreed before anything runs'],
    ],
    includesTitle: 'What we do in your account',
    includes: [
      ['Keyword research', 'The searches worth paying for in Malaysia, in English and Bahasa Malaysia, and the ones to block.'],
      ['Campaign build', 'Campaigns split by service and area, so the budget goes where you want the work.'],
      ['Ad copy', 'Headlines that answer the search in the customer’s own language.'],
      ['Landing page check', 'Where the click lands, and what stops a visitor from asking.'],
      ['Conversion tracking', 'Calls, forms and WhatsApp clicks counted, so Google can look for more people who enquire.'],
      ['Search terms and budget', 'What people really typed, the wasted words taken out, and money moved to what brings enquiries.'],
    ],
    icons: ['search', 'layers', 'pen', 'layout', 'chart', 'card'],
    sections: [
      {
        title: 'How Google Ads charges you',
        body: [
          'On a search campaign you pay when someone clicks, which is why it’s also called PPC, or pay per click. Every search runs its own auction, and Google looks at your bid, at how well your ad and page answer the search, and at who else is bidding right then. That’s why two workshops in the same town can pay different prices for the same word.',
          `You set an average daily budget. Google may spend up to twice that on a busy day, but over a month it charges you no more than 30.4 times the daily figure. Set ${rm(50)} a day and the most you pay Google for the month is ${rm('1,520')}, before tax.`,
        ],
      },
      {
        title: 'Which campaign we’d start with',
        body: [
          'Almost always Search. It’s the plainest deal in advertising: someone types what they want, and you answer. The other types have their place, mostly later.',
        ],
        table: {
          label: 'Google Ads campaign types, what each is good for, and when to hold off',
          head: ['Campaign', 'Good for', 'We’d hold off when'],
          rows: [
            [
              'Search',
              'People looking for what you sell today: a repair, a clinic, a supplier',
              'Nobody searches for it yet. Something new has to be shown first, and Meta ads do that better',
            ],
            [
              'Performance Max',
              'Accounts that already count real enquiries or sales, so Google has something to learn from',
              'Tracking isn’t set up. It will chase whatever is easiest to get',
            ],
            [
              'YouTube',
              'Showing a product or a place to people before they search',
              'You need enquiries this week',
            ],
          ],
        },
      },
      {
        title: 'Google Ads or SEO?',
        body: [
          'If you need enquiries this month, start with ads. They can show within days, and they stop the day you stop paying. <a href="/services/seo/">SEO</a> takes months and brings visitors you don’t pay for by the click.',
          'They also feed each other. A few weeks of ads show you which searches bring people who actually buy. Those are the pages worth building for SEO, and you found them without waiting half a year to learn you’d picked the wrong words.',
        ],
      },
      {
        title: 'What moves the price of Google Ads management',
        body: ['You pay Google for the clicks, and us for the work. These are what change our side of it.'],
        points: [
          ['Services and areas', 'One service in one town is a small job. Ten services in five states is not.'],
          ['The state of the account', 'A tidy account with tracking needs less fixing than one nobody has opened for a year.'],
          ['The page', 'If the click lands on a weak page we’ll say so, and price a <a href="/services/landing-pages/">landing page</a> separately.'],
          ['Your budget', 'A bigger budget usually means more campaigns to look after.'],
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Send us your website on WhatsApp, and tell us which job or product you’d like more of.',
      'We look at what people search for, what your competitors advertise, and your current account if you have one.',
      'We agree the plan, the daily budget and our fee before anything runs.',
      'We build the campaigns and the tracking, then go live.',
      'We keep cleaning the search terms and show you what each campaign brings in.',
    ],
    faqs: [
      [
        'How much do you charge for Google Ads?',
        'There are two parts. You pay Google for clicks, from a daily budget you set, and you pay us a fee to run the campaigns. Click prices depend on your industry and on who else is bidding. We agree the budget and our fee with you before anything runs.',
      ],
      [
        'Is Google Ads the same as SEM?',
        'Nearly. Search engine marketing (SEM) means paid ads on search engines, and in Malaysia that is mostly Google Ads. SEO is the unpaid side of the same results page.',
      ],
      [
        'How fast do Google Ads work?',
        'Ads can show within days of the account being ready. Learning which searches bring paying customers takes longer, usually a few weeks of real clicks.',
      ],
      [
        'Do I need a website to run Google Ads?',
        'You need a page for the ad to open. It can be a single landing page, and we can build it for you.',
      ],
      [
        'Can you take over an account we already have?',
        'Yes. We look at what it spends on, what it counts as a result and what is worth keeping, then agree the plan with you.',
      ],
      [
        'How do I choose a Google Ads agency in Malaysia?',
        'Ask three things before you sign. Who keeps the ad account if you leave? What do they count as a result: clicks, or calls and WhatsApp enquiries? And is their fee separate from the ad budget? Be careful with anyone who promises a position or a number of leads, because nobody controls the auction.',
      ],
    ],
    proof: {
      title: 'Google Ads we run for clients',
      text: 'All three also have their website and their SEO with us, so the ad, the page and the search result say the same thing.',
      picks: [
        { slug: 'aceteam', did: 'Google Ads for a supplier of IT networking and security, with its website and SEO.' },
        { slug: 'one-x-transmission', did: 'Google Ads for a gearbox specialist, with its website, SEO and Google Business Profile.' },
        { slug: 'rouang', did: 'Google Ads for a design-led construction company, with its website, SEO and Meta ads.' },
      ],
    },
    related: ['landing-pages', 'seo', 'facebook-ads'],
    updated: '2026-12-24',
  },

  {
    slug: 'facebook-ads',
    parent: 'paid-advertising',
    name: 'Facebook and Instagram ads',
    menu: 'Meta ads',
    short: 'Meta ads',
    category: 'Meta ads management',
    serviceType: 'Facebook and Instagram (Meta) ads management',
    photo: 'feature-meta-ads',
    summary: 'Facebook and Instagram ads planned, made and run for you, including ads that open a WhatsApp chat.',
    definition:
      'Lean X Digital’s Facebook and Instagram ads service plans, makes and runs Meta ads for Malaysian businesses. The same team designs the posters and videos and manages the campaigns.',
    audience:
      'Businesses that sell something people want once they see it, from food and fashion to home services, and those tired of paying to boost posts that only bring likes.',
    seoTitle: 'Facebook ads management in Malaysia (Meta ads)',
    metaDescription:
      'Facebook and Instagram ads run for Malaysian businesses: ad design, targeting, click-to-WhatsApp campaigns, tracking and budget. You agree the price first.',
    whatsappAsk: 'I’d like help with Facebook and Instagram ads. Here’s my page: ',
    faqTitle: 'Questions about Facebook and Instagram ads',
    automated: {
      feature: 'AI Digital Marketer',
      text: 'Selling online yourself? Nexova’s AI Digital Marketer plans and sets up Facebook and Instagram ads on your own ad account, for a store built with Nexova. You approve every spend.',
    },
    facts: [
      ['Service', 'Meta ads: Facebook, Instagram and Messenger'],
      ['Specialist', 'Meta ads has its own specialist on our team'],
      ['Ads made by', 'Our own creative team'],
      ['Sends people to', 'WhatsApp, a form, a landing page or your store'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'Your ad budget plus our fee, both agreed before anything runs'],
    ],
    includesTitle: 'What we look after',
    includes: [
      ['The offer', 'What the ad promises, worked out with you before anyone opens a design tool.'],
      ['Posters and videos', 'Made by our creative team, in more than one version so you find out which one sells.'],
      ['Audiences', 'Who sees it: by place, age and interest, and people who already know you.'],
      ['Click-to-WhatsApp ads', 'Ads that open a chat with a first message ready to send.'],
      ['Pixel and tracking', 'Meta told about real enquiries and sales, so it looks for more people like that.'],
      ['Budget and testing', 'Money moved to the ads that bring customers, and tired ads replaced.'],
    ],
    icons: ['tag', 'content', 'users', 'whatsapp', 'target', 'chart'],
    sections: [
      {
        title: 'Boosting a post and running ads are different jobs',
        body: [
          'The Boost button is quick, and it’s mostly good at one thing: getting people to react to a post. In Ads Manager you tell Meta which result you’re paying for, such as a WhatsApp chat, a lead or a purchase, and it looks for people likely to do that.',
          'Same poster, same budget, different people. If your last campaign brought 900 likes and two customers, this is the first thing we’d check.',
        ],
      },
      {
        title: 'Where should the ad send people?',
        body: ['This choice matters more than most of the settings. It decides what happens in the ten seconds after the tap.'],
        table: {
          label: 'Where a Meta ad can send people, what each is good for, and what to watch for',
          head: ['Send them to', 'Good for', 'Watch out for'],
          rows: [
            [
              'A WhatsApp chat',
              'Services and bigger purchases, where people have questions first',
              'Someone has to reply, and soon. A chat answered tomorrow is a click you paid for twice',
            ],
            [
              'A form on Facebook',
              'Collecting names and numbers for a call back',
              'It takes two taps, so some people won’t remember filling it in',
            ],
            [
              'A landing page',
              'Anything that needs a little explaining before people ask',
              'A slow page loses them before the first line',
            ],
            [
              'Your online store',
              'Products people can pay for on the spot',
              'Without tracking, Meta can’t tell a buyer from a browser',
            ],
          ],
        },
      },
      {
        title: 'The picture does most of the targeting',
        body: [
          'Meta learns who to show an ad to from the people who stop for it. So a poster that names the town, the problem and the price finds different customers from a pretty one with a slogan. We’d rather spend an hour on the ad than on the audience settings, and we’d say the same if you run your own.',
          'JV Auto Lube is a good example. Its ads come in versions that name each partner workshop’s town: one says Sungai Petani, one says Kuala Terengganu. Same product, same layout, and a driver in either town thinks it was made for them.',
        ],
      },
      {
        title: 'What moves the price of Facebook ads management',
        body: ['Meta takes your ad budget directly. Our fee depends on these.'],
        points: [
          ['How many ads a month', 'New posters and videos are most of the work, and ads do wear out.'],
          ['Video or stills', 'A Reel with people in it takes longer than a poster.'],
          ['Products and branches', 'Every extra product, branch or language needs versions of its own.'],
          ['Where it lands', 'A <a href="/services/landing-pages/">landing page</a> or a <a href="/services/crm/">CRM</a> to catch the leads is priced separately.'],
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Send us your Facebook or Instagram page on WhatsApp, and tell us what you want to sell more of.',
      'We look at your page, your past ads and what your competitors are running.',
      'We agree the offer, the ad budget and our fee before anything runs.',
      'Our creative team makes the ads, and you see them before they go live.',
      'We run them, replace the ones that tire, and show you what each ringgit brought back.',
    ],
    faqs: [
      [
        'How much do you charge for Facebook ads?',
        'There are two parts: the budget you pay Meta, which can start small and which you can change or pause at any time, and our fee for making and running the ads. We agree both with you before anything runs.',
      ],
      [
        'What is the difference between Facebook ads and Meta ads?',
        'They are the same thing. Meta owns Facebook and Instagram, and one Ads Manager runs ads on both, plus Messenger and partner apps.',
      ],
      [
        'Can a Facebook ad open a WhatsApp chat?',
        'Yes. Click-to-WhatsApp ads open a chat with your business number, with a first message ready for the customer to send.',
      ],
      [
        'Why do my ads get likes but no sales?',
        'Often the campaign was set to get engagement, so Meta found people who like posts. Set it to the result you want, such as chats or purchases, then look at what happens after the tap: the page, the price and how fast you reply.',
      ],
      [
        'Do you make the ads as well as run them?',
        'Yes. Our creative team designs the posters and videos, and our Meta ads specialist runs them.',
      ],
      [
        'How do I choose a Facebook ads agency in Malaysia?',
        'Ask whose name the ad account is in, and expect the answer to be yours. Ask what they count as a result: messages and sales, or likes and reach. And ask them to walk you through one enquiry from another client’s ad to the paid invoice. Be careful with anyone who promises a number of sales, because nobody controls who buys.',
      ],
    ],
    proof: {
      title: 'Meta ads we’ve made and run',
      text: 'The posters are the real ones. Each opens the client’s other work with us.',
      picks: [
        { slug: 'jv-auto-lube', did: 'Meta ads in Bahasa Malaysia, with versions that name each partner workshop’s town.', post: 1 },
        { slug: 'tropicor-foods', did: 'Meta ads and social content for a food ingredients maker.', post: 5 },
        { slug: 'one-x-transmission', did: 'Meta ads for a gearbox specialist, next to its Google Ads and social media.', post: 5 },
      ],
    },
    related: ['creative-agency', 'landing-pages', 'google-ads'],
    updated: '2026-12-24',
  },

  {
    slug: 'lead-generation',
    parent: 'paid-advertising',
    name: 'Lead generation',
    menu: 'Lead generation',
    short: 'lead generation',
    category: 'Ads, landing page and follow-up',
    serviceType: 'Lead generation with ads, landing pages, WhatsApp and CRM follow-up',
    photo: 'contact-whatsapp',
    summary: 'The ad, the page and the follow-up built as one job, so enquiries turn into customers.',
    definition:
      'Lean X Digital’s lead generation service brings Malaysian businesses enquiries from people who asked to be contacted, using Google and Meta ads, a landing page, and a follow-up system for what comes in.',
    audience:
      'Businesses that sell by talking to people first, such as property, education, renovation, finance and B2B, and need a steady number of good enquiries rather than one lucky week.',
    seoTitle: 'Lead generation services in Malaysia',
    metaDescription:
      'Lead generation for Malaysian businesses: Google and Meta ads, a landing page, WhatsApp and follow-up built as one system, and counted by customers won.',
    whatsappAsk: 'I’d like more enquiries for my business. Here’s what we sell: ',
    facts: [
      ['Service', 'Inbound lead generation: people come to you'],
      ['Uses', 'Google Ads, Meta ads, landing pages, WhatsApp and CRM'],
      ['Counted by', 'Cost per customer, as well as cost per lead'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'Ad budget plus our fee, agreed before anything runs'],
    ],
    includesTitle: 'What’s in the system',
    includes: [
      ['Offer and questions', 'What you promise, and the two or three questions that sort a buyer from a browser.'],
      ['Ads', 'On Google for people searching now, on Meta for people who aren’t yet.'],
      ['Landing page', 'One page, one offer and one way to ask.'],
      ['WhatsApp and forms', 'Enquiries that reach the right person with the details already in them.'],
      ['Follow-up', 'Every lead in one list, with who called, what was said and what happens next.'],
      ['Lead quality', 'Which ad brought the customers, told back to the ad platform so it finds more like them.'],
    ],
    icons: ['tag', 'megaphone', 'layout', 'whatsapp', 'users', 'check'],
    sections: [
      {
        title: 'Cheap leads can be the expensive ones',
        body: [
          'A low cost per lead looks good in a report. Follow the money one step further and the answer often flips. Here are two campaigns with made-up figures, the sum we’d do for any account.',
        ],
        table: {
          label: 'Example: cost per lead against cost per customer, for two campaigns',
          head: ['', 'Campaign A', 'Campaign B'],
          rows: [
            ['Spent', rm(800), rm(750)],
            ['Leads', '100', '30'],
            ['Cost per lead', rm(8), rm(25)],
            ['Became customers', '4', '9'],
            ['Cost per customer', rm(200), rm(83)],
          ],
          note: 'Example figures, to show the sum. Campaign A wins the report and B wins the month.',
        },
      },
      {
        title: 'Most leads are lost after they arrive',
        body: [
          'Most businesses reply more slowly than they think they do. Somebody fills in a form at 9.40 pm, gets a call at 11 the next morning, and by then has spoken to whoever answered that night.',
          'So before we suggest a bigger budget, we ask to see how the last twenty enquiries were handled. If half of them never got a second message, more ads would only give you more people to ignore. Fix the follow-up, then spend.',
        ],
      },
      {
        title: 'B2B lead generation: inbound, not cold calling',
        body: [
          'Some companies use “lead generation” to mean calling strangers from a list and booking appointments. We don’t do that. Our leads come from people who saw an ad or a page and asked.',
          'If you sell to a few hundred large companies you could name today, a good salesperson with a phone may serve you better than ads. We’ll tell you so.',
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp what you sell, what one customer is worth to you, and where your enquiries come from now.',
      'We look at your ads, your page and how enquiries are followed up.',
      'We agree what to fix or build first, the ad budget and our fee.',
      'We build the page, the ads, the tracking and the follow-up list.',
      'We run it, and report cost per customer alongside cost per lead.',
    ],
    faqs: [
      [
        'How much does a lead cost in Malaysia?',
        'It depends on what you sell, where, and how much you ask before someone can enquire. A name and number costs less than a quote request with a budget in it, and is usually worth less. We agree a budget with you, then judge it by the cost per customer.',
      ],
      [
        'Do you guarantee a number of leads?',
        'No. Nobody controls who clicks, and a guaranteed number is easy to hit with poor leads. We agree what a good lead looks like, then report how many of those came in and what each one cost.',
      ],
      [
        'Do you sell contact lists or make cold calls?',
        'No. We bring in people who asked to be contacted, through ads and pages.',
      ],
      [
        'Do I need a CRM?',
        'Not on day one. If one person answers every enquiry, a shared sheet can do. Once two or more people reply, a CRM stops leads falling between them.',
      ],
    ],
    proof: {
      title: 'Enquiry systems we’ve built',
      text: 'Each of these sites ends in a question answered or an enquiry sent.',
      picks: [
        { slug: 'bina-plus', did: 'A website in two languages with a project catalogue and quote requests.' },
        { slug: 'first-class-credit', did: 'A website in two languages with an online application form.' },
        { slug: 'one-x-transmission', did: 'Ads on Google and Meta, a campaign landing page, and the website they lead to.' },
      ],
    },
    related: ['google-ads', 'facebook-ads', 'crm'],
    updated,
  },

  /* ---------- Creative agency ---------- */
  {
    slug: 'social-media-management',
    parent: 'creative-agency',
    name: 'Social media management',
    menu: 'Social media management',
    short: 'social media management',
    category: 'Social media and content',
    serviceType: 'Social media management and content creation',
    photo: 'make-social-media-content',
    summary: 'Your Facebook, Instagram and TikTok planned, made and posted for you, month after month.',
    definition:
      'Lean X Digital’s social media management service plans, makes and posts content for Malaysian businesses on Facebook, Instagram and TikTok, in English and Bahasa Malaysia.',
    audience:
      'Businesses whose page went quiet when things got busy, or that post often and still look like three different companies.',
    seoTitle: 'Social media management in Malaysia',
    metaDescription:
      'Social media management and content creation for Malaysian businesses: a monthly plan, posts, Reels and captions in English and Bahasa Malaysia, by our team.',
    whatsappAsk: 'I’d like help with my social media. Here’s my page: ',
    facts: [
      ['Service', 'Social media planning, content and posting'],
      ['Platforms', 'Facebook, Instagram and TikTok. LinkedIn for B2B'],
      ['Content', 'Posts, carousels, stories, Reels and short videos'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'By the month, agreed before work starts'],
    ],
    includesTitle: 'What we take off your hands',
    includes: [
      ['Monthly plan', 'What goes up and why, agreed with you before anything is designed.'],
      ['Posts and carousels', 'Designed in your brand’s look, so a customer knows it’s you before reading the name.'],
      ['Reels and short videos', 'Filmed or cut from what you have, with captions for people watching on mute.'],
      ['Captions', 'Written in English, Bahasa Malaysia or both, the way your customers talk.'],
      ['Posting', 'Scheduled and published, including the weeks when you’re busiest.'],
      ['Monthly look-back', 'What people saved, shared and asked about, and what we’d change next month.'],
    ],
    icons: ['clock', 'content', 'play', 'language', 'sync', 'chart'],
    sections: [
      {
        title: 'What your page is really for',
        body: [
          'Very few people find a clinic or a contractor by scrolling. They hear of you somewhere else, from a friend, an ad or Google, then open your page to see if you’re real. If the last post wished everyone a happy Raya two years ago, that’s the answer they get.',
          'So we treat the page as proof first. It should show recent work, answer the questions people ask before buying, and look like the same company that sends the invoice. Reach comes second, and if you want it every week, a small <a href="/services/facebook-ads/">ad budget</a> behind the best posts will do more than posting twice as often.',
        ],
      },
      {
        title: 'Content creation: what we’d post',
        body: ['Every business is different, but if we had to fill your next month tomorrow, this is where we’d start.'],
        points: [
          ['The work itself', 'The job, the dish, the before and after. The phone photo your staff took is often better than a stock picture.'],
          ['Answers', 'Open your WhatsApp. The five questions you answer every week are five posts.'],
          ['An offer', 'Say the price or how it’s worked out. People ask “how much?” because the post didn’t tell them.'],
          ['The people', 'Who does the work. Customers trust a face faster than a logo.'],
          ['Festive greetings', 'One good one for the days that matter to your customers. Twelve a year is a calendar, not a plan.'],
        ],
      },
      {
        title: 'What moves the price of social media management',
        body: ['Social media is priced by the month. These change the figure most.'],
        points: [
          ['Posts and videos', 'How many of each. A video takes several times the work of a poster.'],
          ['Filming', 'Whether we come to you with a camera or work from what you send.'],
          ['Platforms and languages', 'A TikTok isn’t a Facebook post cropped to fit, and a good caption in Malay isn’t a translation.'],
          ['Ads', 'Running <a href="/services/facebook-ads/">Meta ads</a> from the same content is a separate job with its own budget.'],
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Send us your page on WhatsApp, and a page you wish yours looked like.',
      'We look at what you’ve posted, what people reacted to and what’s missing.',
      'We agree how much content you need each month, and the price.',
      'We plan the month, make the content, and you approve it before it goes up.',
      'We post it, look back at the month with you, and plan the next one.',
    ],
    faqs: [
      [
        'What does social media management include?',
        'A monthly plan, the design of posts and carousels, short videos, captions in English or Bahasa Malaysia, scheduling and posting, and a look back at what worked. Answering comments and messages stays with you. We agree the number of posts and videos with you first.',
      ],
      [
        'How much do you charge for social media management?',
        'It is priced by the month and depends on how many posts and videos you need, whether we film, and how many platforms and languages you use. We agree the scope and price with you before any work starts.',
      ],
      [
        'Do I need to give you photos?',
        'Real photos of your work help more than anything else, and phone photos are fine. If you have none, we can plan a shoot.',
      ],
      [
        'Do I see the posts before they go up?',
        'Yes. You approve the month’s content before anything is posted.',
      ],
      [
        'Will social media alone bring in sales?',
        'Sometimes, but slowly. Posts mostly help people who already heard of you decide. To reach new people every week, put a budget behind the best posts or run ads beside them.',
      ],
      [
        'How do I choose a social media agency in Malaysia?',
        'Look at pages they run for clients now, not their own. Ask who answers comments and messages, and within how many hours. Ask where the photos come from, and whether you keep the files if you leave. And ask how they’ll show you it’s working: in enquiries, not likes.',
      ],
    ],
    proof: {
      title: 'Pages we’ve looked after',
      text: 'From IT vendors to a payments company. Open each one to see more of the posts.',
      picks: [
        { slug: 'enfrasys', did: 'Social media management and content for an IT services company that sells to other companies.', post: 1 },
        { slug: 'payright', did: 'Brand identity, content and social media management for a payments company.', post: 1 },
        { slug: 'byki', did: 'Social media management and content in Bahasa Malaysia for a car diagnostics app.', post: 4 },
      ],
    },
    related: ['facebook-ads', 'creative-agency', 'landing-pages'],
    updated: '2026-12-23',
  },

  /* ---------- Websites, CRM and apps ---------- */
  {
    slug: 'landing-pages',
    parent: 'web-development',
    name: 'Landing pages',
    menu: 'Landing pages',
    short: 'landing pages',
    category: 'Landing page design and development',
    serviceType: 'Landing page design, copywriting and development',
    photo: 'make-landing-pages',
    summary: 'One page for one offer, written and built to get an enquiry from the click you paid for.',
    definition:
      'Lean X Digital’s landing page service writes, designs and builds single pages for Malaysian businesses that run ads, each made for one offer and one action, such as a WhatsApp message, a form or a booking.',
    audience:
      'Businesses paying for clicks that land on a home page, a Facebook page or a page that takes six seconds to open.',
    seoTitle: 'Landing page design and development in Malaysia',
    metaDescription:
      'Landing pages written, designed and built for Malaysian businesses that run ads: one offer, fast on phones, with WhatsApp, forms and tracking set up.',
    whatsappAsk: 'I’d like a landing page. Here’s what it’s for: ',
    facts: [
      ['Service', 'Landing page copy, design and development'],
      ['Made for', 'Google Ads and Meta ads campaigns'],
      ['Comes with', 'WhatsApp or form enquiries, and tracking in GA4'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'By the page, agreed before work starts'],
    ],
    includesTitle: 'What goes into one page',
    includes: [
      ['The message', 'One offer, said the way your customer would say it, matched to the ad that brings them.'],
      ['Copywriting', 'Every word written by us, in English, Bahasa Malaysia or both.'],
      ['Design', 'Laid out for a phone first, because that’s where the click comes from.'],
      ['A fast build', 'Light pages that open quickly on mobile data.'],
      ['Enquiries', 'A WhatsApp button, a form or a booking, with the details your team needs.'],
      ['Tracking', 'GA4 and the ad platforms told when someone enquires, so you know what each one cost.'],
    ],
    icons: ['tag', 'pen', 'layout', 'spark', 'whatsapp', 'chart'],
    sections: [
      {
        title: 'Landing page or website?',
        body: ['You may need both, for different people. The quickest way to tell is to ask where the visitor just came from.'],
        table: {
          label: 'The difference between a landing page and a website',
          head: ['', 'Landing page', 'Website'],
          rows: [
            ['Its job', 'One offer, one action', 'Everything about the business'],
            ['Visitors come from', 'One ad or one campaign', 'Google, referrals, your name card'],
            ['Menu', 'None, or almost none', 'Full'],
            ['You need it when', 'You’re paying for each click', 'People look you up by name'],
          ],
        },
      },
      {
        title: 'What we put on the page, and why',
        body: ['We have opinions about this. The order matters too.'],
        points: [
          ['The same promise as the ad', 'If the ad says RM 99 and the page opens with your company history, they’re gone.'],
          ['The price, or how it’s worked out', 'Hiding it doesn’t create curiosity. It brings messages that say “price?” and nothing else.'],
          ['Proof beside the button', 'A real photo, a real job, a name. People check one last time just before they tap.'],
          ['One action', 'Three buttons that do different things get fewer taps than one.'],
          ['The last doubt, answered', 'How long, how far, what if it doesn’t fit. Your staff already know the question.'],
        ],
      },
      {
        title: 'What moves the price of a landing page',
        body: ['A landing page can be a template with your logo on it, or a page researched, written and tested for one campaign. Both get called a landing page, which is why the prices you’re quoted look so far apart.'],
        points: [
          ['Who writes it', 'Copy is the biggest difference between a cheap page and a good one.'],
          ['Versions', 'A second language, or a version for each branch or product.'],
          ['What it has to do', 'A WhatsApp button is quick. A booking calendar or a price calculator is a small app.'],
          ['Photos', 'Using yours, or having us take them.'],
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp what the page should sell, and send the ad if you already have one.',
      'We ask what customers ask you, and look at the pages you’re up against.',
      'We agree what the page needs to do, and the price.',
      'We write it, design it and build it, and you approve the words and the design.',
      'We set up the tracking and put it live before the ads start.',
    ],
    faqs: [
      [
        'How much do you charge for a landing page?',
        'It depends on who writes it, how many versions you need and what it has to do. A template with your logo costs far less than a page researched and written for one campaign. We agree the scope and price with you before any work starts.',
      ],
      [
        'What is a landing page?',
        'A landing page is a single web page made for one offer and one action. It is where people arrive after clicking an ad, and it asks them to do one thing, such as send a WhatsApp message or fill in a form.',
      ],
      [
        'Do I need a landing page if I already have a website?',
        'If you run ads, usually yes. A home page speaks to everyone. A landing page continues the sentence the ad started.',
      ],
      [
        'Can the landing page send enquiries to WhatsApp?',
        'Yes. The button opens a chat with your number and a first message ready, so you can see which page and which offer it came from.',
      ],
    ],
    proof: {
      title: 'Pages built for ads',
      text: 'All three run beside Meta ads made by the same team.',
      picks: [
        { slug: 'one-x-transmission', did: 'A landing page for a campaign, and the website behind it.' },
        { slug: 'jv-auto-lube', did: 'Landing pages to go with its Meta ads in Bahasa Malaysia.', post: 2 },
        { slug: 'lubov-laser', did: 'A landing page for laser hair removal, with the Meta ads that lead to it.' },
      ],
    },
    related: ['google-ads', 'facebook-ads', 'web-development'],
    updated: '2026-12-24',
  },

  {
    slug: 'ecommerce',
    parent: 'web-development',
    name: 'E-commerce websites',
    menu: 'E-commerce',
    short: 'e-commerce websites',
    category: 'Online stores and catalogues',
    serviceType: 'E-commerce website design and development',
    photo: 'sellers-own-store',
    summary: 'An online store of your own: ready-made with Nexova, or built to order when you need more.',
    definition:
      'Lean X Digital builds e-commerce websites for Malaysian businesses in two ways: Nexova, our own self-growing store website, for most online sellers, and custom stores and product catalogues for businesses that need something it doesn’t cover.',
    audience:
      'Sellers who want customers to come back to them instead of to a marketplace, and companies with a catalogue too large or too particular for a template.',
    seoTitle: 'E-commerce website design in Malaysia',
    metaDescription:
      'E-commerce websites for Malaysian businesses: Nexova for most online sellers, or a custom store or catalogue built to order. See which one fits, and why.',
    whatsappAsk: 'I’d like to talk about an online store. Here’s what I sell: ',
    automated: {
      title: 'Nexova, our own store website',
      feature: 'Nexova',
      text: `For most sellers this is the answer. Nexova is a self-growing store website: paste a TikTok Shop or Shopee link and it builds your store. Its AI team makes your content, plans your Meta ads and works on your SEO, and your stock stays in sync.${nexovaPrice ? ` From ${rm(nexovaPrice.monthly)} a month (${nexovaPrice.asOf}).` : ''}`,
    },
    facts: [
      ['Service', 'Online stores and product catalogues'],
      ['Ready-made option', `Nexova, ${nexovaDated}`],
      ['Built to order', 'For catalogues, quotes, dealers and bookings'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'Custom stores are priced by project, agreed before work starts'],
    ],
    includesTitle: 'What a custom store can include',
    includes: [
      ['Product catalogue', 'Search, filters and product pages your own staff can update.'],
      ['Orders your way', 'A checkout, a quote request or a WhatsApp order, whichever your customers prefer.'],
      ['Prices by customer', 'Dealer, bulk or member prices that show only to the right people.'],
      ['Two languages', 'English and Bahasa Malaysia written for each reader, instead of translated by a plugin.'],
      ['Search-ready pages', 'Product pages with names, descriptions and data Google can read.'],
      ['Tracking', 'GA4 set up to count orders and enquiries from day one.'],
    ],
    icons: ['store', 'bag', 'tag', 'language', 'search', 'chart'],
    sections: [
      {
        title: 'Three ways to sell online, compared',
        body: ['We make one of these and build another, so read this knowing that. We’ve tried to be fair to the third.'],
        table: {
          label: 'Selling on a marketplace, with Nexova, or on a custom store',
          head: ['', 'Shopee or TikTok Shop', 'Nexova', 'Custom store'],
          rows: [
            ['Best when', 'You’re new and need buyers now', 'You sell already and want customers of your own', 'Your products or prices don’t fit a normal shop'],
            ['You pay', 'Fees on each sale', nexovaPrice ? `From ${rm(nexovaPrice.monthly)} a month` : 'By the month', 'A project price, then upkeep'],
            ['Who sees it', 'Shoppers browsing every seller', 'People you bring, with ads, content and SEO built in', 'People you bring'],
            ['Next to your product', 'Your competitors’', 'Only your own', 'Only your own'],
          ],
        },
      },
      {
        title: 'When we’d tell you to stay on Shopee',
        body: [
          'If you have no repeat customers yet and nothing set aside for ads, a marketplace is still the cheapest place to find your first hundred buyers. A store of your own has no passers-by. Somebody has to bring them.',
          'It starts to pay when people come back, when they search for your brand by name, or when marketplace fees cost you more each month than a store would. You can keep both. Most sellers should.',
        ],
      },
      {
        title: 'When a ready-made store isn’t enough',
        body: [
          'Some catalogues don’t behave. Tropicor Foods sells food ingredients to retail and food service, so it needed a catalogue a buyer can browse, not a cart. Jom Kaki Motor wanted one place for its bikes, gear and parts, with every enquiry going to WhatsApp. You don’t add a motorcycle to a basket. Neither site started from a shop template.',
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp what you sell, where you sell it now, and roughly how many products you have.',
      'We tell you whether Nexova covers it. If it does, you can start the same day at nexova.my.',
      'If it doesn’t, we agree what to build and the price.',
      'We design and build the store, and load the products with you.',
      'We hand it over, show your staff how to run it, and set up tracking.',
    ],
    faqs: [
      [
        'How much does an e-commerce website cost in Malaysia?',
        `It depends on the route. Nexova, our ready-made store website, is ${nexovaDated}. A custom store is priced by project, and we agree the scope and price with you before any work starts.`,
      ],
      [
        'Should I use Nexova or a custom store?',
        'Nexova if you sell products with a price and a photo, and want the marketing built in. A custom store if you need dealer prices, quotes, bookings or a catalogue that doesn’t work like a normal shop.',
      ],
      [
        'Can my website sync stock with Shopee and TikTok Shop?',
        'Yes, with Nexova. Its smart inventory keeps your stock in sync with Shopee and TikTok Shop, so an order on one updates the others.',
      ],
      [
        'Do I have to leave Shopee or TikTok Shop?',
        'No. Keep selling there and add a store of your own beside it.',
      ],
    ],
    proof: {
      title: 'Catalogues we’ve built',
      text: 'Built to order, because neither sells in a way a cart and a checkout could handle.',
      picks: [
        { slug: 'jom-kaki-motor', did: 'A catalogue of motorcycles, gear and parts, with every enquiry going to WhatsApp.' },
        { slug: 'tropicor-foods', did: 'A website and product catalogue for a food ingredients maker.' },
      ],
    },
    related: ['web-development', 'facebook-ads', 'seo'],
    updated,
  },

  {
    slug: 'crm',
    parent: 'web-development',
    name: 'CRM systems',
    menu: 'CRM systems',
    short: 'CRM systems',
    category: 'CRM and business systems',
    serviceType: 'Custom CRM and business operations system development',
    photo: 'make-crm-systems',
    summary: 'Every lead, customer and job in one place, built around the way your team already works.',
    definition:
      'Lean X Digital builds CRM systems and business operations systems for Malaysian companies, so every lead, customer, job and follow-up sits in one place that the whole team can see.',
    audience:
      'Companies where two or more people answer the same customers, and nobody can say who was supposed to call back.',
    seoTitle: 'Custom CRM and business systems in Malaysia',
    metaDescription:
      'CRM and business systems built for Malaysian companies: leads, customers, jobs and follow-ups in one place. When to build, when to buy, what moves the price.',
    whatsappAsk: 'I’d like to talk about a CRM or business system. Here’s how we work now: ',
    faqTitle: 'Questions about CRM systems',
    facts: [
      ['Service', 'Custom CRM and business operations systems'],
      ['Replaces', 'Spreadsheets, paper job cards and chat threads'],
      ['Works on', 'Phone, tablet and computer, in a browser'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'By project, agreed before work starts'],
    ],
    includesTitle: 'What it can do for you',
    includes: [
      ['Lead capture', 'Enquiries from your website, forms and ads land in the list without anyone typing them in.'],
      ['Pipeline', 'New, quoted, won or lost. Your own stages, in your own words.'],
      ['Follow-ups', 'A reminder to the right person on the right day, so nobody is forgotten quietly.'],
      ['Customer records', 'Every job, quote and note for one customer on one screen.'],
      ['Jobs and bookings', 'What’s in progress, who’s on it and when it’s due.'],
      ['Reports', 'Which ad or page brought the customers who paid.'],
    ],
    icons: ['mail', 'route', 'clock', 'users', 'briefcase', 'chart'],
    sections: [
      {
        title: 'When a spreadsheet is still enough',
        body: [
          'One person, a few enquiries a day, all from one place? Keep the spreadsheet. We mean it. A CRM won’t fix a business that hasn’t outgrown Excel, and you’ll stop opening it by the second month.',
          'It starts to pay the day two people reply to the same customer with two different prices, or when you ask how many quotes are still open and the room goes quiet.',
        ],
      },
      {
        title: 'Buy one or build one?',
        body: ['For an ordinary sales process, buy. Ready-made CRMs are good and there’s no prize for owning your own. Build when the way you work is the thing that makes you money.'],
        table: {
          label: 'A ready-made CRM compared with one built for you',
          head: ['', 'Ready-made', 'Built for you'],
          rows: [
            ['You can start', 'This week', 'After we’ve mapped how you work'],
            ['You pay', 'Per user, every month', 'Once to build, then upkeep'],
            ['Fits', 'A normal sales process', 'Job cards, bookings, branches, approvals'],
            ['The risk', 'Paying for features nobody opens', 'It needs someone on your side to decide how it should work'],
          ],
        },
      },
      {
        title: 'What moves the price of a CRM system',
        body: ['The screens are the easy part. These are what take the time.'],
        points: [
          ['Who uses it', 'Sales only, or sales, workshop, accounts and the boss, each seeing different things.'],
          ['What it connects to', 'Your website and forms are straightforward. Older accounting software may not be.'],
          ['Rules', 'Approvals, commissions and branch targets are where every company is different.'],
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp how an enquiry becomes a paid job today, even if it’s messy.',
      'We map it with the people who do the work, and find where things get lost.',
      'We agree what to build first, and the price. Usually that’s smaller than the list you started with.',
      'We build it in stages, and your team uses the first part while we build the next.',
      'We show everyone how to use it, and stay on to fix and improve it as agreed.',
    ],
    faqs: [
      [
        'What is a CRM system?',
        'CRM stands for customer relationship management. A CRM system is one place that keeps every lead and customer, what was said to them, and what should happen next.',
      ],
      [
        'How much do you charge for a CRM system?',
        'A ready-made CRM is usually paid per user each month. One built for you is priced by project, and depends on who uses it, what it connects to and the rules it has to follow. We agree the scope and price with you before any work starts.',
      ],
      [
        'Can a CRM connect to WhatsApp?',
        'Yes, in the simple way: a button that opens a WhatsApp chat and logs the enquiry in the CRM.',
      ],
    ],
    proof: {
      title: 'Systems our clients run on',
      text: 'Their screens hold customers’ details, so here are the companies instead.',
      picks: [
        { slug: 'one-x-transmission', did: 'A business operations system to run its workshop, alongside its website and ads.' },
        { slug: 'byki', did: 'A business operations system for a car diagnostics app, plus the app and its website.' },
      ],
    },
    related: ['automation', 'lead-generation', 'web-development'],
    updated: '2026-12-23',
  },

  {
    slug: 'automation',
    parent: 'web-development',
    name: 'Business and marketing automation',
    menu: 'Automation',
    short: 'automation',
    category: 'Business automation',
    serviceType: 'Business process automation and marketing automation',
    photo: 'make-booking-and-lead-capture',
    summary: 'The repeated jobs in your business done by a system: replies, quotes, bookings, reminders and reports.',
    definition:
      'Lean X Digital’s automation service sets up systems that do a business’s repeated work, such as first replies, quotes, bookings, reminders and reports, so staff can spend their time on customers.',
    audience:
      'Companies whose staff copy the same details from WhatsApp to a spreadsheet to an invoice, and whose owner still makes the weekly report by hand on a Sunday.',
    seoTitle: 'WhatsApp and business automation in Malaysia',
    metaDescription:
      'Business automation for Malaysian companies: enquiry replies, instant quotes, bookings, reminders and reports. What to automate first, and what to leave alone.',
    whatsappAsk: 'I’d like to automate something in my business. Here’s the job that takes too long: ',
    facts: [
      ['Service', 'Business process and marketing automation'],
      ['Good first jobs', 'Quotes, bookings, reminders and enquiry replies'],
      ['Connects', 'Your website, forms, WhatsApp, CRM and spreadsheets'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'By project, agreed before work starts'],
    ],
    includesTitle: 'What we can automate',
    includes: [
      ['First replies', 'A new enquiry can get an answer and reach the right person straight away, day or night.'],
      ['Instant quotes', 'The customer picks a size, an area and a date, and sees the price without waiting for anyone.'],
      ['Bookings', 'Slots that fill themselves, with a reminder the day before.'],
      ['Renewals and repeat orders', 'A message when a service, a policy or a refill is due.'],
      ['Data entry', 'Details typed once and copied everywhere they’re needed.'],
      ['Reports', 'Your weekly numbers can be ready on Monday without anyone making them.'],
    ],
    icons: ['whatsapp', 'tag', 'clock', 'sync', 'layers', 'chart'],
    sections: [
      {
        title: 'What to automate first',
        body: [
          'Find the job someone does the same way more than twenty times a week. That’s it. Don’t start with the cleverest idea in the meeting.',
          'Do the sum before you pay anyone. If each enquiry takes six minutes to copy from WhatsApp into a sheet, and forty come in a week, that’s four hours a week, or two working days a month, spent moving words from one screen to another.',
          'So far, we’ve built first replies and weekly reports for our own products. We can set them up for your business too.',
        ],
      },
      {
        title: 'What we’d leave to a person',
        body: [
          'An angry customer. A quote big enough to matter. Anything where a wrong answer costs more than a slow one.',
          'A good automation knows when to stop and fetch someone. If a supplier tells you theirs never needs to, ask what it says to a customer who writes in all capitals.',
        ],
      },
      {
        title: 'Two kinds, and they meet in the middle',
        body: ['Companies usually ask for one and need a bit of the other.'],
        points: [
          ['Marketing automation', 'Everything between an enquiry and a sale: the first reply, the follow-ups, the reminder to someone who asked for a price and went quiet.'],
          ['Business automation', 'Everything after it: job cards, stock, invoices, renewals and the report at the end of the week.'],
          ['Where a CRM fits', 'It’s the list both of them read from. Without <a href="/services/crm/">one place for your customers</a>, an automation just makes mistakes faster.'],
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp about one job that takes too long, and how often it happens.',
      'We watch how it’s done now, including the exceptions nobody wrote down.',
      'We agree what the system does, when it hands over to a person, and the price.',
      'We build it and run it beside the old way until both give the same answer.',
      'You switch over. We fix what real customers find.',
    ],
    faqs: [
      [
        'What is business automation?',
        'Business automation means a system does a repeated task that a person did by hand, such as replying to a new enquiry, sending a quote, reminding a customer or making a report.',
      ],
      [
        'What is marketing automation?',
        'Marketing automation is the part of it that deals with leads: replying to enquiries, following up, sending reminders and recording what happened, without someone doing each step by hand.',
      ],
      [
        'How much does automation cost?',
        'It depends on how many steps the job has, what has to be connected and how many exceptions there are. We agree the scope and price with you before any work starts.',
      ],
      [
        'Can you set up WhatsApp automation?',
        'The free part, yes: quick replies and away messages in the WhatsApp Business app, and pages that hand a customer over to WhatsApp with the first message already written. A system that sends WhatsApp messages by itself goes through Meta’s WhatsApp Business Platform, which we don’t set up for clients yet. Since 1 October 2026 Meta charges per message there: RM 0.0564 for each reply after the first 1,000 a month, and RM 0.3467 for each marketing message (rates read in December 2026).',
      ],
    ],
    proof: {
      title: 'Work that does itself',
      text: 'Three sites that do a job staff would otherwise do by hand.',
      picks: [
        { slug: 'saiboss-enterprise', did: 'An instant price checker for waste bin rental, then a booking over WhatsApp.' },
        { slug: 'first-class-credit', did: 'An online application form, in English and Bahasa Malaysia.' },
        { slug: 'jom-kaki-motor', did: 'Pages for trade-ins and for road tax and insurance renewal that hand over to WhatsApp.' },
      ],
    },
    related: ['crm', 'ai-solutions', 'lead-generation'],
    updated: '2026-12-24',
  },

  {
    slug: 'ai-solutions',
    parent: 'web-development',
    name: 'AI solutions for businesses',
    menu: 'AI solutions',
    short: 'AI solutions',
    category: 'AI agents and AI built into your systems',
    serviceType: 'AI solutions for businesses: AI agents, assistants and AI features in business systems',
    photo: 'two-ways-nexova',
    summary: 'AI put to work on a real job in your business, with a person still in charge of what matters.',
    definition:
      'Lean X Digital builds AI solutions for Malaysian businesses: AI agents that do marketing work, assistants that answer customers from your own information, and AI inside the systems your staff already use.',
    audience:
      'Owners who have tried ChatGPT, liked it, and want to know what it could do inside the business rather than beside it.',
    seoTitle: 'AI solutions for businesses in Malaysia: agents and automation',
    metaDescription:
      'AI solutions for Malaysian businesses from a team that builds and runs its own AI agents: marketing, customer replies, documents and reports, with you in charge.',
    whatsappAsk: 'I’d like to use AI in my business. Here’s the job I have in mind: ',
    faqTitle: 'Questions about AI solutions',
    automated: {
      title: 'Nexova Autopilot, the AI team we built',
      feature: 'Nexova Autopilot',
      text: 'Four AI agents that make a store’s content, plan its Meta ads and work on its SEO, led by one that reports to the owner. They are trained on the workflows our own team runs for clients, and the owner approves every ad spend. It’s the best way to see how we think AI should behave.',
    },
    facts: [
      ['Service', 'AI agents, assistants and AI features for business systems'],
      ['Our own example', 'Nexova Autopilot, a team of four AI agents'],
      ['Nexova’s AI', 'Built on Claude, by Anthropic'],
      ['Languages', 'English and Bahasa Malaysia'],
      ['Price', 'By project, agreed before work starts'],
    ],
    includesTitle: 'Where we can put AI to work',
    includes: [
      ['Marketing agents', 'Ad ideas, images, captions and articles drafted from your own products, for you to approve.'],
      ['Customer replies', 'Common questions answered from your price list and policies, with a person one step away.'],
      ['Documents', 'Forms, invoices and receipts read, and the details put where they belong.'],
      ['Sorting enquiries', 'Each message read, labelled and sent to the right person.'],
      ['Reports in words', 'The week’s figures turned into a few sentences you’ll actually read.'],
      ['AI in your system', 'Added to the CRM or app your staff already open every day.'],
    ],
    icons: ['spark', 'chat', 'content', 'route', 'chart', 'code'],
    sections: [
      {
        title: 'Start with the job, not the AI',
        body: [
          'Plenty of companies have bought an AI tool this year and can’t tell you what changed. The question went in backwards: they asked what AI can do, when they should have asked what takes their staff all Tuesday.',
          'So we start with one job and one number. How long does it take now? How often is it wrong? If AI can’t beat both, we’ll suggest a form or a plain <a href="/services/automation/">automation</a>. It’s cheaper, and it never makes anything up.',
          'The AI we’ve built so far runs in our own products, Nexova above all, and we can build it into your business too.',
        ],
      },
      {
        title: 'What AI does well, and where we keep a person',
        body: ['AI is a fast, well-read assistant that is sometimes confidently wrong. Give it work you can check.'],
        table: {
          label: 'Jobs AI does well, and the part a person keeps',
          head: ['Job', 'AI does', 'A person keeps'],
          rows: [
            ['Ad content', 'Drafts of images, videos and captions', 'Choosing what fits the brand, and approving the spend'],
            ['Customer questions', 'Opening hours, prices, what’s in stock', 'Complaints, refunds and big orders'],
            ['Documents', 'Reading and filling in the fields', 'Checking the ones it isn’t sure about'],
            ['Reports', 'Saying what changed and where', 'Deciding what to do about it'],
          ],
        },
      },
      {
        title: 'AI agent, chatbot or AI automation?',
        body: ['The words get used for the same thing in sales decks. They aren’t the same, and neither is the bill.'],
        points: [
          ['Automation', 'Follows fixed steps. Same input, same result, every time. Best when the rules are clear.'],
          ['Chatbot', 'Answers questions in a chat. Good ones know your business. Poor ones send people round in circles until they call.'],
          ['AI agent', 'Is given a goal and works out the steps, such as planning a campaign and preparing the ads. It needs limits, and someone who approves what it does.'],
        ],
      },
      {
        title: 'The question to ask any AI supplier',
        body: [
          '“What happens when it’s wrong?” Listen for a real answer: who notices, how it’s corrected, and what it isn’t allowed to do on its own. In Nexova, that answer is that no ad money moves until the owner approves it.',
          'Ask where your customers’ data goes too, and get it in writing. That one matters whether you hire us or someone else.',
        ],
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Tell us on WhatsApp which job you’d hand over first if you could.',
      'We look at how it’s done now and tell you whether AI is the right tool for it.',
      'We agree what it does, what it must never do alone, and the price.',
      'We build a small version and test it on real examples from your business.',
      'Once you trust the answers, we connect it to your systems and show your team how to use it.',
    ],
    faqs: [
      [
        'What AI solutions can a small business use?',
        'The useful ones are ordinary: drafting ad content, answering common customer questions, reading documents into a system and summarising reports. Start with one job that happens every week and takes hours.',
      ],
      [
        'How much does an AI solution cost?',
        'There are usually two parts: building it, and the running cost of the AI model, which grows with use. We agree the scope and price with you before any work starts, and explain the running cost first.',
      ],
      [
        'What is the difference between an AI agent and a chatbot?',
        'A chatbot answers questions in a chat. An AI agent is given a goal and carries out steps towards it, such as planning an ad campaign. An agent needs clear limits and a person who approves its work.',
      ],
      [
        'Does Lean X Digital build its own AI?',
        'We build on AI models that already exist rather than training our own. Nexova’s AI is built on Claude, an AI model made by Anthropic.',
      ],
    ],
    related: ['automation', 'crm', 'web-development'],
    updated: '2026-12-24',
  },
];
