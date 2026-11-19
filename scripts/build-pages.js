import { readFile, writeFile } from 'node:fs/promises';
import { pages, siteUrl } from '../src/site.js';

const out = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', out), 'utf8');

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function pageHtml({ path, label, description, notFound = false }) {
  const title = escapeHtml(`${label} | Sai Samay`);
  const url = escapeHtml(`${siteUrl}${path}`);
  const text = escapeHtml(description);
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${text}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${text}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  return notFound ? html.replace('</head>', '<meta name="robots" content="noindex" /></head>') : html;
}

const notFound = { path: '/404', label: 'Page not found', description: 'This portfolio page could not be found.', notFound: true };
await Promise.all([...pages, notFound].map((page) =>
  writeFile(new URL(`${page.path.slice(1)}.html`, out), pageHtml(page))
));
