// Compares the built pages in /out with the saved SEO state of the indexed site (seo-baseline.json).
//   npm run check                         -> reports every difference
//   node scripts/check-seo.mjs --save <folder>  -> saves a folder of .html pages as the new baseline
import fs from 'node:fs';

const FILE = new URL('./seo-baseline.json', import.meta.url);
const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');
const clean = (s) => decode(s.replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function readPage(html) {
  html = html.replace(/<!-- -->/g, '');
  const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), decode(m[2])]));
  const tags = (name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((m) => attrs(m[0]));
  const page = { title: clean(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''), meta: {}, jsonld: [] };
  for (const m of tags('meta')) {
    const key = m.name || m.property;
    if (key) page.meta[key] = [...new Set([...(page.meta[key] ?? []), m.content])].sort();
  }
  page.canonical = tags('link').filter((l) => l.rel === 'canonical').map((l) => l.href);
  page.jsonld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.stringify(JSON.parse(m[1])));
  const body = html.slice(html.indexOf('<body')).replace(/<(script|style)\b.*?<\/\1>/gs, '');
  page.headings = [...body.matchAll(/<(h[1-6])\b[^>]*>(.*?)<\/\1>/gs)].map((m) => `${m[1]} ${clean(m[2])}`);
  page.links = [...body.matchAll(/<a\b[^>]*>/g)].map((m) => attrs(m[0]).href);
  page.images = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => { const a = attrs(m[0]); return `${a.src} | ${a.alt}`; });
  page.text = clean(body);
  return page;
}

const readFolder = (dir) =>
  Object.fromEntries(fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => [f, readPage(fs.readFileSync(`${dir}/${f}`, 'utf8'))]));

if (process.argv[2] === '--save') {
  fs.writeFileSync(FILE, JSON.stringify(readFolder(process.argv[3]), null, 1));
  console.log('Baseline saved.');
} else {
  const before = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const after = readFolder('out');
  let problems = 0;
  const report = (file, what, a, b) => { problems++; console.log(`${file}: ${what}\n   was: ${String(a).slice(0, 220)}\n   now: ${String(b).slice(0, 220)}`); };
  for (const [file, old] of Object.entries(before)) {
    const now = after[file];
    if (!now) { report(file, 'PAGE MISSING (would be a 404)', file, 'nothing'); continue; }
    for (const key of new Set([...Object.keys(old.meta), ...Object.keys(now.meta)]))
      if (JSON.stringify(old.meta[key]) !== JSON.stringify(now.meta[key])) report(file, `meta ${key}`, old.meta[key], now.meta[key]);
    for (const key of ['title', 'canonical', 'jsonld', 'headings', 'links', 'images', 'text']) {
      const a = JSON.stringify(old[key]), b = JSON.stringify(now[key]);
      if (a === b) continue;
      let i = 0; while (a[i] === b[i]) i++;
      report(file, key, a.slice(Math.max(0, i - 60)), b.slice(Math.max(0, i - 60)));
    }
  }
  console.log(problems ? `${problems} difference(s) found.` : `OK: ${Object.keys(before).length} pages, no SEO differences.`);
  process.exitCode = problems ? 1 : 0;
}
