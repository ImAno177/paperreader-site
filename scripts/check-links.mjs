// Checks every internal link, anchor, and image in the built site. Run it after `pnpm build`.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = 'dist';
const origin = process.env.SITE_URL ?? 'https://imano177.github.io';
const base = `/${(process.env.BASE_PATH ?? '/paperreader-site').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');

if (!existsSync(dist)) {
  console.error('dist/ is missing. Run `pnpm build` first.');
  process.exit(1);
}

const decode = (value) => value.replace(/&#38;|&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const attributes = (html, names) =>
  [...html.matchAll(new RegExp(`\\s(?:${names})=(?:"([^"]*)"|'([^']*)')`, 'g'))].map((match) =>
    decode(match[1] ?? match[2]),
  );

const pages = new Map();
for (const entry of readdirSync(dist, { recursive: true })) {
  if (!entry.endsWith('.html')) continue;
  const file = join(dist, entry);
  const html = readFileSync(file, 'utf8').replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1');
  pages.set(file, { html, ids: new Set(attributes(html, 'id')) });
}

const problems = [];
for (const [file, { html }] of pages) {
  const path = relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
  // Starlight gives the 404 page a canonical URL that GitHub Pages does not serve as a directory.
  const content = path === '404.html' ? html.replace(/<link rel="canonical"[^>]*>|<meta property="og:url"[^>]*>/g, '') : html;

  const previewImages = [...content.matchAll(/<meta property="og:image" content="([^"]*)"/g)].map((match) => decode(match[1]));
  for (const link of new Set([...attributes(content, 'href|src|data-light-src|data-dark-src'), ...previewImages])) {
    let url;
    try {
      url = new URL(link, new URL(base + path, origin));
      decodeURIComponent(url.pathname + url.hash);
    } catch {
      problems.push(`${file}: ${link} is malformed`);
      continue;
    }
    if (url.origin !== new URL(origin).origin) continue;

    const target = decodeURIComponent(url.pathname);
    if (!target.startsWith(base)) {
      problems.push(`${file}: ${link} leaves the base path ${base}`);
      continue;
    }

    let targetFile = join(dist, target.slice(base.length));
    if (existsSync(targetFile) && statSync(targetFile).isDirectory()) targetFile = join(targetFile, 'index.html');
    if (!existsSync(targetFile)) {
      problems.push(`${file}: ${link} does not exist`);
    } else if (url.hash && pages.has(targetFile) && !pages.get(targetFile).ids.has(decodeURIComponent(url.hash.slice(1)))) {
      problems.push(`${file}: ${link} has no matching anchor`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`${problems.length} broken internal links.`);
  process.exit(1);
}
console.log(`Checked ${pages.size} pages. No broken internal links.`);
