// Text versions of the brand asset checklist (src/data/brand-assets.ts) for the downloads on /brand-assets/:
// one Markdown document with everything, and two CSV files (assets, placements) for a spreadsheet.
import {
  assets,
  checkedOn,
  direction,
  flows,
  openDecisions,
  phases,
  placements,
  type BrandAsset,
  type Placement,
} from '../data/brand-assets';
import { formatDate } from '../data/site';
import { pagePattern } from './asset-map';

const one = (s: string | undefined) => (s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const cell = (s: string | undefined) => one(s).replace(/\|/g, '\\|');
const list = (items: string[]) => items.map((s) => `- ${one(s)}`).join('\n');

/** A placement's pages as written for people: '*' is every page. */
export const pagesText = (p: Pick<Placement, 'pages'>) => p.pages.map((x) => (x === '*' ? 'every page' : x)).join(', ');

/** A real address to open a placement's page at: the first page a template stands for. */
export function examplePath(page: string) {
  if (page === '*') return '/';
  if (!page.includes('*')) return page;
  const re = pagePattern(page);
  return flows.find((f) => re.test(f.page))?.page ?? page.replace(/\*\/?/g, '');
}

const assetLine = (a: BrandAsset) =>
  `| ${a.id} | ${cell(a.name)} | ${a.type} | ${a.status} | ${a.priority} | ${a.source} | ${cell(a.format)} | ${cell(a.sizes)} | ${a.placements.join(', ')} |`;

export function checklistMarkdown() {
  const out: string[] = [];
  out.push('# Lean X Digital: brand asset checklist');
  out.push('');
  out.push(
    `Checked against the site on ${formatDate(checkedOn)}. Planning only: this checklist is not published on the live site. ` +
      `${assets.length} assets, ${placements.length} placements.`,
  );
  out.push('');
  out.push('## Visual direction');
  out.push('');
  if (direction.summary) out.push(one(direction.summary), '');
  if (direction.tension) out.push(`**What to reconcile.** ${one(direction.tension)}`, '');
  if (direction.recommendation) out.push(`**Recommendation.** ${one(direction.recommendation)}`, '');
  if (direction.palette.length) {
    out.push('### Palette (proposed)', '', '| Colour | Hex | Role | Share |', '| --- | --- | --- | --- |');
    for (const s of direction.palette) out.push(`| ${cell(s.name)} | ${s.hex} | ${cell(s.role)} | ${cell(s.share)} |`);
    out.push('');
  }
  for (const alt of direction.alternatives) {
    out.push(`### Alternative: ${one(alt.name)}`, '', one(alt.summary), '');
    out.push(alt.palette.map((s) => `${s.name} ${s.hex}`).join(', '), '');
    out.push(`Pros: ${one(alt.pros)}`, '', `Cons: ${one(alt.cons)}`, '');
  }
  if (direction.tokenChanges) out.push('### Token changes', '', one(direction.tokenChanges), '');
  if (direction.families.length) {
    out.push('## Asset families', '');
    for (const f of direction.families) {
      out.push(`### ${f.id}: ${one(f.name)}`, '');
      out.push(`- Role: ${one(f.role)}`, `- Style: ${one(f.style)}`, `- Do: ${one(f.do)}`, `- Do not: ${one(f.dont)}`);
      out.push(`- Specs: ${one(f.specs)}`, `- Motion: ${one(f.motion)}`, '');
    }
  }
  const rules: [string, string[]][] = [
    ['Flow rules', direction.flowRules],
    ['Motion rules', direction.motionRules],
    ['Accessibility', direction.accessibility],
    ['Performance', direction.performance],
  ];
  for (const [title, items] of rules) if (items.length) out.push(`## ${title}`, '', list(items), '');
  if (openDecisions.length) {
    out.push('## Open decisions', '');
    openDecisions.forEach((d, i) => {
      out.push(`${i + 1}. **${one(d.question)}** ${one(d.why)} Options: ${one(d.options)}${d.blocks.length ? ` Blocks: ${d.blocks.join(', ')}.` : ''}`);
    });
    out.push('');
  }
  if (phases.length) {
    out.push('## Production order', '');
    phases.forEach((p, i) => out.push(`${i + 1}. **${one(p.name)}** (${one(p.when)}). ${one(p.why)} Assets: ${p.assets.join(', ')}.`));
    out.push('');
  }
  out.push(`## Assets (${assets.length})`, '');
  out.push('| ID | Name | Type | Status | Priority | Source | Format | Sizes | Used in |');
  out.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const a of assets) out.push(assetLine(a));
  out.push('', '### Briefs', '');
  for (const a of assets) {
    out.push(`#### ${a.id}: ${one(a.name)}`, '');
    out.push(`${a.type}, ${a.family} family. ${one(a.brief)}`, '');
    if (a.mustShow) out.push(`- Show: ${one(a.mustShow)}`);
    if (a.mustAvoid) out.push(`- Avoid: ${one(a.mustAvoid)}`);
    if (a.motion) out.push(`- Motion: ${one(a.motion)}`);
    out.push(`- Alt text: ${one(a.alt)}`);
    if (a.dependsOn) out.push(`- Needs: ${one(a.dependsOn)}`);
    out.push('');
  }
  out.push(`## Placements by page (${placements.length})`, '');
  for (const f of flows) {
    out.push(`### ${one(f.pageName)} (${f.page}${f.build === 'draft' ? ', draft' : ''})`, '');
    if (f.note) out.push(one(f.note), '');
    out.push('| Order | Section | Weight now | Weight | Action | Placements |', '| --- | --- | --- | --- | --- | --- |');
    f.sequence.forEach((s, i) =>
      out.push(`| ${i + 1} | ${cell(s.section)} | ${s.weightNow} | ${s.weight} | ${s.action} | ${s.placements.join(', ')} |`),
    );
    out.push('');
  }
  out.push('### Every placement', '');
  out.push('| ID | Pages | Section | Weight | Now | Assets | Selector |', '| --- | --- | --- | --- | --- | --- | --- |');
  for (const p of placements) {
    out.push(
      `| ${p.id} | ${cell(pagesText(p))} | ${cell(p.section)} | ${p.weight} | ${cell(p.now)} | ${p.assets.join(', ')} | \`${cell(p.selector)}\` |`,
    );
  }
  out.push('');
  return out.join('\n');
}

const csv = (rows: unknown[][]) =>
  rows
    .map((r) =>
      r
        .map((v) => {
          const t = Array.isArray(v) ? v.join(' ') : String(v ?? '');
          return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
        })
        .join(','),
    )
    .join('\r\n');

export const assetsCsv = () =>
  csv([
    ['ID', 'Name', 'Type', 'Family', 'Status', 'Priority', 'Source', 'Format', 'Sizes', 'Motion', 'Alt text', 'Needs', 'Brief', 'Show', 'Avoid', 'Used in'],
    ...assets.map((a) => [
      a.id,
      a.name,
      a.type,
      a.family,
      a.status,
      a.priority,
      a.source,
      a.format,
      a.sizes,
      a.motion,
      a.alt,
      a.dependsOn,
      a.brief,
      a.mustShow,
      a.mustAvoid,
      a.placements,
    ]),
  ]);

export const placementsCsv = () =>
  csv([
    ['ID', 'Pages', 'Section', 'Weight', 'Now', 'Assets', 'How it sits', 'Hidden when', 'Measured', 'Selector', 'Source'],
    ...placements.map((p) => [
      p.id,
      pagesText(p),
      p.section,
      p.weight,
      p.now,
      p.assets,
      p.guidance,
      p.hiddenWhen,
      p.measured,
      p.selector,
      p.source,
    ]),
  ]);
