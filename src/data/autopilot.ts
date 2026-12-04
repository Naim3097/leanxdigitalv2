// Nexova Autopilot, for the draft section on Nexova's page (components/NexovaAutopilot.astro), shown in previews only
// until the owner approves it (lib/drafts.ts). The four agents, what each does and how they work together are the
// owner's own description (4 December 2026). The one approval stated as a fact is the one Nexova's platform states:
// the AI Digital Marketer plans Meta ads on the seller's own ad account, and the seller approves every spend.
// Anything the owner has not confirmed (whether Autopilot is open, how articles are approved) stays in brackets.
// No Autopilot visuals: every frame is a placeholder (ImageSlot, previews only) naming the real material to send,
// from one Autopilot run on one of Nexova's own stores. Without that material, each step reads complete as words.

export interface Agent {
  name: string;
  /** What the agent covers, in a few words, set over its name. */
  role: string;
  text: string;
}

export interface JobStep {
  who: string;
  title: string;
  text: string;
  /** Who takes the work next, and what they get (for the seller's own step: what happens then). */
  next: string;
  /** The seller's own step, drawn as a light card among the team's steps. */
  you?: boolean;
  /** The real material to send for this step's frame (previews only). */
  supply: string;
}

/** Until the owner says whether Autopilot is open. The demo still calls it coming soon. The short form goes wherever
 * a line elsewhere on the site speaks of Autopilot (the home page, the service pages' cards). */
export const autopilotStatus =
  '[To confirm: open to every Nexova store, or still being tested on Nexova’s own stores first, as the demo says]';
export const autopilotStatusShort = '[To confirm: open now, or coming soon as the demo says]';

export const autopilotLead: Agent = {
  name: 'AI Account Manager',
  role: 'Team lead',
  text: 'Talks with you about your store, spots opportunities and suggests ways to grow. It leads the other three.',
};

export const autopilotSpecialists: Agent[] = [
  {
    name: 'AI Digital Marketer',
    role: 'Ads',
    // The owner's "helps plan, create, set up and optimise", and the platform's approval line
    text: 'Helps you plan, set up and improve your Meta ads, on your own ad account. You approve every spend.',
  },
  {
    name: 'AI Creative',
    role: 'Images and video',
    text: 'Makes ad images, visuals and short videos from your own products.',
  },
  {
    name: 'AI SEO Specialist',
    role: 'Search',
    text: 'Finds what shoppers search for, plans your content and writes the articles that answer it.',
  },
];

const frame = '4:3, at least 1200 × 900 px, with no customer names, phone numbers or results';

export const autopilot = {
  label: 'Nexova Autopilot',
  // The owner's own line, word for word
  title: 'A website that grows by itself',
  // One phrase for the training everywhere: "the workflows our team runs for clients"
  lede: 'Nexova Autopilot gives your store its own AI team: four AI agents, trained to work together on the workflows our team runs for clients. An AI Account Manager leads three specialists and reports to you.',
  together:
    'They don’t work alone. They share what they find and pass the work along, so an opportunity turns into action: ads, visuals and articles.',
  you: { name: 'You', role: 'Your store', text: 'The AI Account Manager reports to you. You approve every ad spend.' },
  diagramCaption: 'How the team is organised: a diagram, not a screen from Nexova.',
  job: {
    label: 'One job, start to finish',
    title: 'How an opportunity becomes a campaign',
    scene: 'Say you sell batik scarves. A new batch is back in stock, and payday is a week away.',
    steps: [
      {
        who: 'AI Account Manager',
        title: 'Spots the opportunity',
        text: 'You mention the new stock. It spots the payday chance and suggests a payday push for the scarves.',
        next: 'the AI Digital Marketer, with the brief.',
        supply: `The AI Account Manager’s message about one opportunity, from a real Autopilot run on one of Nexova’s own stores. ${frame}.`,
      },
      {
        who: 'AI Digital Marketer',
        title: 'Plans the campaign',
        text: 'It works out who to reach, what to say and how much to spend. The ads are for your own Meta ad account.',
        next: 'the AI Creative, with what the ads need.',
        supply: `The campaign plan the AI Digital Marketer made for that opportunity. Budgets may be blurred. ${frame}.`,
      },
      {
        who: 'AI Creative',
        title: 'Makes the ads',
        text: 'It makes the ad images and a short video from your own product photos.',
        next: 'the AI Digital Marketer, for the campaign.',
        supply: `The ad images and one frame of the short video the AI Creative made for that campaign, from the store’s own products. ${frame}.`,
      },
      {
        who: 'AI SEO Specialist',
        title: 'Writes for search',
        text: 'Meanwhile, it finds what shoppers search for around batik and payday. Then it writes an article for your store that answers it.',
        next: 'the AI Account Manager, for its report to you.',
        supply: `The article the AI SEO Specialist wrote for that opportunity, as it shows on the store. ${frame}.`,
      },
      {
        who: 'You',
        you: true,
        title: 'You approve the spend',
        text: 'You approve every spend the AI Digital Marketer plans. Nothing is spent on ads until you approve it.',
        next: 'the ads run on your own Meta ad account. The AI Account Manager reports back to you.',
        supply: `The step where the seller approves the spend, as the seller sees it. ${frame}.`,
      },
    ] satisfies JobStep[],
  },
  decide: {
    title: 'Where you decide',
    items: [
      {
        title: 'What you spend on ads',
        text: 'The AI Digital Marketer plans Meta ads on your own ad account. You approve every spend.',
      },
      {
        title: 'Articles on your store',
        // Until the owner says how an article reaches the store
        text: '[To confirm: you approve each article before it goes on your store, or the AI SEO Specialist publishes it]',
        confirm: true,
      },
    ],
  },
  close: 'That’s what we mean by a website that grows by itself.',
  // Nexova's support line, where a real person replies (the platform's own words for it). The component builds the
  // link from the Help fact in products.ts, so the number lives in one place.
  help: 'Questions about Autopilot? Message the Nexova team, and a real person replies.',
  helpMessage: 'Hi Nexova, I’d like to ask about Autopilot.',
};

/** The home page's Nexova lines in previews: the Two ways intro and Nexova card, and step 04 of the path. They say
 * Nexova comes with its own AI team, and never that it acts without the seller where the seller approves. */
export const autopilotHome = {
  waysIntro: 'Nexova gives you an AI team, trained on the workflows our team runs for clients.',
  waysCard:
    'A store website with its own AI team. The team makes your content, works on your SEO and plans your Meta ads. You approve every ad spend.',
  pathTitle: 'Selling online? Let Nexova work on it',
  pathText: `Your own store website comes with an AI team for content, Meta ads and SEO. You approve every ad spend. ${autopilotStatusShort}`,
};

/** The Autopilot agent that does each service's work, for the Nexova card on that service's page (previews only):
 * its name for the card's title, its line, and the real material its frame waits for (the same as its step on
 * Nexova's page). */
export const serviceAgents: Partial<Record<string, { agent: string; text: string; supply: string }>> = {
  'creative-agency': {
    agent: 'AI Creative',
    text: `It makes ad images, visuals and short videos from your own products. It follows the workflows our team runs for clients. It is one of four AI agents in Nexova Autopilot. ${autopilotStatusShort}`,
    supply: `Ad images and one frame of a short video made by Nexova’s AI Creative for one of Nexova’s own stores (the same material as step 03 on Nexova’s page). ${frame}.`,
  },
  'paid-advertising': {
    agent: 'AI Digital Marketer',
    text: `It helps you plan, set up and improve your Meta ads, on your own ad account. It follows the workflows our team runs for clients. You approve every spend. It is one of four AI agents in Nexova Autopilot. ${autopilotStatusShort}`,
    supply: `A Meta ads plan made by Nexova’s AI Digital Marketer for one of Nexova’s own stores, budgets blurred if you like (the same material as step 02 on Nexova’s page). ${frame}.`,
  },
  seo: {
    agent: 'AI SEO Specialist',
    text: `It finds what shoppers search for, plans your content and writes the articles that answer it. It follows the workflows our team runs for clients. It is one of four AI agents in Nexova Autopilot. ${autopilotStatusShort}`,
    supply: `An article written by Nexova’s AI SEO Specialist, as it shows on one of Nexova’s own stores (the same material as step 04 on Nexova’s page). ${frame}.`,
  },
};

/** Questions about Autopilot for Nexova's page, in previews only, after "What is Nexova?". */
export const autopilotFaqs: [string, string][] = [
  [
    'What is Nexova Autopilot?',
    'Nexova Autopilot is a team of four AI agents that works on your store. They are an AI Account Manager, an AI Digital Marketer, an AI SEO Specialist and an AI Creative. The AI Account Manager leads the other three and reports to you.',
  ],
  [
    'Do the AI agents work together?',
    'Yes. They share what they find and pass the work along. Say the AI Account Manager spots an opportunity. The AI Digital Marketer plans the campaign, and the AI Creative makes the images and video. The AI SEO Specialist writes for search.',
  ],
  [
    // Ad spend is the one approval the platform states, so the question is about ads
    'Does Autopilot spend on ads without asking me?',
    'No. The AI Digital Marketer plans Meta ads on your own ad account, and you approve every spend.',
  ],
  [
    'Is Nexova Autopilot available now?',
    '[Your answer. If it is open: “Yes. Nexova Autopilot is part of Nexova on the (plan names) plans.” If not yet: “Not yet. We are testing it on our own stores first. It opens in your Nexova dashboard when it is ready.”]',
  ],
];
