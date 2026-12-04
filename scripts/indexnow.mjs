// Tells IndexNow engines (Bing, Yandex, Seznam, Naver and others) that pages changed.
// Bing also grounds Copilot answers. Google does not use IndexNow; use Search Console for Google.
//
// Run after a deploy has gone live:  npm run build && npm run indexnow
// Submits every URL in dist/sitemap.xml. To submit only some: npm run indexnow -- /about/ /products/nexova/
import { readFileSync, readdirSync } from 'node:fs';

const HOST = 'www.leanxdigital.io';
const keyFile = readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file (32 hex chars + .txt) found in /public.');
const key = keyFile.replace('.txt', '');

let built;
try {
  built = readFileSync('dist/sitemap.xml', 'utf8');
} catch {
  throw new Error('No dist/sitemap.xml found. Run "npm run build" first.');
}

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => new URL(p, `https://${HOST}`).href)
  : [...built.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

// Before telling anyone, check the live site serves what was built here. Three checks, and any one of
// them failing means nothing is sent:
// 1. The key file. IndexNow engines fetch it from the host to prove ownership, and it is missing while
//    the domain is still on the old site. It is the same in every build, so it cannot tell builds apart.
// 2. The sitemap. It lists every page and the date it last changed, so a build that is not deployed yet
//    does not match the live one. (A change that moves no page's date still matches.)
// 3. Every URL to be sent answers 200 on the live host, with no redirect. This catches a page named on
//    the command line that is not deployed, such as a draft.
const get = (url, init) => fetch(url, init).catch(() => null);
const answered = (r) => (r ? `answered HTTP ${r.status}` : 'could not be reached');
// One line per page, without the spacing, so line endings and indentation never count as a difference
const pages = (xml) =>
  [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map((m) => m[1].replace(/\s+/g, ''))
    .sort()
    .join('\n');

const keyUrl = `https://${HOST}/${keyFile}`;
const mapUrl = `https://${HOST}/sitemap.xml`;

const problem = await (async () => {
  const strays = urlList.filter((u) => new URL(u).host !== HOST);
  if (strays.length) return `These URLs are not on ${HOST}: ${strays.join(', ')}`;

  const liveKey = await get(keyUrl);
  if (!liveKey?.ok || (await liveKey.text()).trim() !== key) {
    return `${keyUrl} ${answered(liveKey)}${liveKey?.ok ? ' but does not hold this key' : ''}. Is the new site live on ${HOST}?`;
  }

  const liveMap = await get(mapUrl);
  if (!liveMap?.ok || pages(await liveMap.text()) !== pages(built)) {
    return (
      `${mapUrl} ${answered(liveMap)}${liveMap?.ok ? ' but does not match dist/sitemap.xml' : ''}. ` +
      `Deploy this build, wait for it to go live, then run this again.`
    );
  }

  // The status is all that is needed. An unread page body keeps its connection, and so Node, open for seconds.
  const statuses = await Promise.all(
    urlList.map(async (u) => {
      const r = await get(u, { redirect: 'manual' });
      await r?.body?.cancel();
      return r?.status ?? 0;
    }),
  );
  const notLive = urlList.flatMap((u, i) => (statuses[i] === 200 ? [] : [`${u} (${statuses[i] || 'no answer'})`]));
  if (notLive.length) return `These URLs do not answer 200 on ${HOST}: ${notLive.join(', ')}`;

  return '';
})();

// process.exitCode, not process.exit(): exiting straight after a fetch can crash Node on Windows
if (problem) {
  console.error(`IndexNow: nothing sent. ${problem}`);
  process.exitCode = 1;
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: keyUrl, urlList }),
  });
  console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
  if (!res.ok) {
    console.log(await res.text());
    process.exitCode = 1;
  }
}
