// Runs after `next build`: makes /out ready to upload and stops if an indexed page is missing.
import fs from 'node:fs';
import path from 'node:path';

const out = 'out';

// Next.js also writes page data as .txt files. This site does not use them, and Google should not find them.
for (const entry of fs.readdirSync(out, { recursive: true, withFileTypes: true })) {
  const file = path.join(entry.parentPath, entry.name);
  if (entry.isFile() && entry.name.endsWith('.txt') && file !== path.join(out, 'robots.txt')) fs.rmSync(file);
}
// Remove the folders that are now empty (they have the same names as pages).
for (const entry of fs.readdirSync(out, { withFileTypes: true })) {
  const dir = path.join(out, entry.name);
  if (entry.isDirectory() && !fs.readdirSync(dir, { recursive: true, withFileTypes: true }).some((e) => e.isFile())) {
    fs.rmSync(dir, { recursive: true });
  }
}

// PHP parts: blog, enquiry mail and the .htaccess address rules.
fs.cpSync('server', out, { recursive: true });
fs.rmSync(`${out}/mail-config.example.php`, { force: true });
if (!fs.existsSync(`${out}/mail-config.php`)) {
  console.warn('WARNING: server/mail-config.php is missing, so enquiry mails will not work. Copy mail-config.example.php.');
}

const urls = [...fs.readFileSync(`${out}/sitemap.xml`, 'utf8').matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname);
const missing = urls.filter((url) => {
  if (url === '/blog') return !fs.existsSync(`${out}/blogs.php`);
  return !fs.existsSync(`${out}${url === '/' ? '/index' : url}.html`);
});
if (missing.length) {
  console.error('STOP: these sitemap pages were not built and would give 404:\n' + missing.join('\n'));
  process.exit(1);
}
console.log(`All ${urls.length} sitemap pages are in /out.`);
