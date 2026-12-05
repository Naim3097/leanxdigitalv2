// Nexova Autopilot: the section on Nexova's page (components/NexovaAutopilot.astro), its questions there, the agent
// cards on the service pages and the home page's lines. Live since 4 December 2026, when the owner said the feature
// is ready. The four agents, what each does and how they work together are the owner's own description (4 December
// 2026). The one approval stated as a fact is the one Nexova's platform states: the AI Digital Marketer plans Meta
// ads on the seller's own ad account, and the seller approves every spend.
// Anything the owner has not confirmed (which plans include Autopilot, how articles are approved) is said in
// previews only, in brackets or draft notes, never on the live site.
// No screens, captures or sketches of Autopilot's work. Each step shows its agent's icon (the same icons as Nexova's
// feature tabs) under a stock photo of the batik example's scene on the seller's side (the owner's request of
// 5 December 2026: data/visuals.ts, job-*), until real material from one Autopilot run on one of Nexova's own
// stores can take its place.
import type { IconName } from '../components/Icon.astro';
import type { VisualKey } from './visuals';

export interface Agent {
  name: string;
  /** What the agent covers, in a few words, set over its name. */
  role: string;
  text: string;
  /** The agent's line icon: the icon of the Nexova feature whose work it does. */
  icon: IconName;
}

export interface JobStep {
  who: string;
  icon: IconName;
  title: string;
  text: string;
  /** Who takes the work next, and what they get (for the seller's own step: what happens then). */
  next: string;
  /** The seller's own step, drawn as a light card among the team's steps. */
  you?: boolean;
  /** The step's photo, 4:3 at the top of its card: a stock scene of the example, never a screen of Autopilot. */
  visual: VisualKey;
}

/** What waits for the owner's word, listed in previews only (Nexova's page and the review page). */
export const autopilotToConfirm = [
  'Which Nexova plans include Autopilot, and how a store switches it on (the live site says only that it is ready)',
  'How articles are approved: the seller approves each one before it goes on the store, or the AI SEO Specialist publishes it',
  'Whether the Autopilot agents are built on Claude, as the page’s “AI” fact says of Nexova’s AI',
];

export const autopilotLead: Agent = {
  name: 'AI Account Manager',
  role: 'Team lead',
  text: 'Talks with you about your store, spots opportunities and suggests ways to grow. It leads the other three.',
  icon: 'chat',
};

export const autopilotSpecialists: Agent[] = [
  {
    name: 'AI Digital Marketer',
    role: 'Ads',
    // The owner's "helps plan, create, set up and optimise", and the platform's approval line
    text: 'Helps you plan, set up and improve your Meta ads, on your own ad account. You approve every spend.',
    icon: 'megaphone',
  },
  {
    name: 'AI Creative',
    role: 'Images and video',
    text: 'Makes ad images, visuals and short videos from your own products.',
    icon: 'content',
  },
  {
    name: 'AI SEO Specialist',
    role: 'Search',
    text: 'Finds what shoppers search for, plans your content and writes the articles that answer it.',
    icon: 'search',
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
        icon: 'chat',
        title: 'Spots the opportunity',
        text: 'You mention the new stock. It spots the payday chance and suggests a payday push for the scarves.',
        next: 'the AI Digital Marketer, with the brief.',
        visual: 'job-stock',
      },
      {
        who: 'AI Digital Marketer',
        icon: 'megaphone',
        title: 'Plans the campaign',
        text: 'It works out who to reach, what to say and how much to spend. The ads are for your own Meta ad account.',
        next: 'the AI Creative, with what the ads need.',
        visual: 'job-plan',
      },
      {
        who: 'AI Creative',
        icon: 'content',
        title: 'Makes the ads',
        text: 'It makes the ad images and a short video from your own product photos.',
        next: 'the AI Digital Marketer, for the campaign.',
        visual: 'job-create',
      },
      {
        who: 'AI SEO Specialist',
        icon: 'search',
        title: 'Writes for search',
        text: 'Meanwhile, it finds what shoppers search for around batik and payday. Then it writes an article for your store that answers it.',
        next: 'the AI Account Manager, for its report to you.',
        visual: 'job-write',
      },
      {
        who: 'You',
        icon: 'check',
        you: true,
        title: 'You approve the spend',
        text: 'You approve every spend the AI Digital Marketer plans. Nothing is spent on ads until you approve it.',
        next: 'the ads run on your own Meta ad account. The AI Account Manager reports back to you.',
        visual: 'job-approve',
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
        // Previews only, until the owner says how an article reaches the store
        title: 'Articles on your store',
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

/** The home page's Nexova lines: the Two ways intro and Nexova card, and step 04 of the path. They say Nexova comes
 * with its own AI team, and never that it acts without the seller where the seller approves. */
export const autopilotHome = {
  waysIntro: 'Nexova gives you an AI team, trained on the workflows our team runs for clients.',
  waysCard:
    'A store website with its own AI team, Nexova Autopilot. It makes your content, plans your Meta ads and works on your SEO, and you approve every ad spend.',
  pathTitle: 'Selling online? Let Nexova work on it',
  pathText: 'Your own store website comes with an AI team for content, Meta ads and SEO. You approve every ad spend.',
};

/** For each service with an Autopilot agent (its card on that service's page): the real material its frame waits for
 * in previews, the same as its step on Nexova's page. The card's title and words are the service's `automated`
 * entry (data/services.ts), so llms.txt says the same. */
export const serviceAgentSupply: Partial<Record<string, string>> = {
  'creative-agency': `Ad images and one frame of a short video made by Nexova’s AI Creative for one of Nexova’s own stores (the same material as step 03 on Nexova’s page). ${frame}.`,
  'paid-advertising': `A Meta ads plan made by Nexova’s AI Digital Marketer for one of Nexova’s own stores, budgets blurred if you like (the same material as step 02 on Nexova’s page). ${frame}.`,
  seo: `An article written by Nexova’s AI SEO Specialist, as it shows on one of Nexova’s own stores (the same material as step 04 on Nexova’s page). ${frame}.`,
};

/** Questions about Autopilot for Nexova's page, after "What is Nexova?" (in the page and its structured data). */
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
    // The owner's word (4 December 2026): ready. Which plans include it is not stated anywhere yet.
    'Is Nexova Autopilot available now?',
    'Yes. Nexova Autopilot is ready. If you have questions about it for your store, message the Nexova team, and a real person replies.',
  ],
];
