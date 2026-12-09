import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../src/App';
import { getPageMetadata, publicPages, siteUrl } from '../src/seo';

const template = await readFile('dist/index.html', 'utf8');
const publicPaths = Object.keys(publicPages);

if (!template.includes('<!-- page-metadata -->') || !template.includes('<div id="root"></div>')) {
  throw new Error('Execute o build do Vite antes de gerar as páginas estáticas.');
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

for (const path of [...publicPaths, '/briefing', '/404']) {
  const { title, description, canonical, robots } = getPageMetadata(path);
  const head = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="robots" content="${robots}">`,
  ];

  if (description) head.push(`<meta name="description" content="${escapeHtml(description)}">`);
  if (canonical) head.push(`<link rel="canonical" href="${canonical}">`);
  if (path === '/') {
    head.push('<meta name="google-site-verification" content="whfCNbaKWbNnFm2dsoiirur9448-DncagdqTg6INj2k">');
  }

  const markup = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
  const html = template
    .replace('<!-- page-metadata -->', () => head.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);

  await writeFile(`dist/${path === '/' ? 'index' : path.slice(1)}.html`, html);
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`),
  '</urlset>',
].join('\n');

await Promise.all([
  writeFile('dist/sitemap.xml', `${sitemap}\n`),
  writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`),
]);
