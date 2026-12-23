// The groups the Insights articles fall into. Each belongs to one part of what we do, so an article always has a
// service to lead to, and the Insights page can say what it covers.
import type { IconName } from '../components/Icon.astro';

export const topics = {
  costs: { name: 'Costs and prices', icon: 'tag' },
  choosing: { name: 'Choosing help', icon: 'check' },
  ads: { name: 'Google and Meta ads', icon: 'target' },
  seo: { name: 'SEO', icon: 'search' },
  websites: { name: 'Websites', icon: 'layout' },
  systems: { name: 'CRM, automation and AI', icon: 'layers' },
} satisfies Record<string, { name: string; icon: IconName }>;

export type TopicKey = keyof typeof topics;
