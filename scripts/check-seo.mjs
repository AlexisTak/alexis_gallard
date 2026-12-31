import { readdir, readFile, access } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { origin } from '../src/lib/origin.mjs';

const errors = [];
const titles = new Set();
const canonicals = new Set();
const descriptions = new Set();
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))).flat();
}
const files = (await walk('dist')).filter(f => f.endsWith('.html'));
const indexable = new Set();
const oldHost = 'alexisgallard.vercel.app';
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const fail = message => errors.push(`${file}: ${message}`);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/s)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/s)?.[1];
  const image = html.match(/<meta property="og:image" content="([^"]+)"/s)?.[1];
  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/s)?.[1];
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';
  if (html.includes(oldHost)) fail('ancien domaine présent dans le HTML');
  if (!file.endsWith('404.html')) {
    const path = relative('dist', file).split(sep).join('/').replace(/index\.html$/, '');
    const expected = `${origin}/${path}`;
    if (canonical !== expected) fail(`canonique attendue : ${expected}`);
    if (!robots.includes('index') || /noindex|nosnippet|nofollow/.test(robots)) fail('indexation ou extrait bloqué');
    indexable.add(expected);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"?#]*)/g)) {
    if (!href.endsWith('/') && !/\.\w+$/.test(href)) fail(`lien sans slash final : ${href}`);
  }
  for (const [value, seen, label] of [[title,titles,'titre'],[description,descriptions,'description'],[canonical,canonicals,'canonique']]) {
    if (!value || seen.has(value)) fail(`${label} absent ou dupliqué`);
    seen.add(value);
  }
  if ((html.match(/<h1(?:\s|>)/g) ?? []).length !== 1) fail('un seul H1 attendu');
  if (!/<html[^>]*lang="fr"/.test(html)) fail('langue française absente');
  if (canonical !== ogUrl) fail('URL Open Graph différente de la canonique');
  try {
    const url = new URL(canonical);
    if (url.protocol !== 'https:' || /localhost|127\.0\.0\.1/.test(url.hostname)) fail('canonique non publique');
    const path = url.pathname;
    if (path !== '/' && !path.endsWith('/') && !path.endsWith('.html')) fail('slash canonique absent');
    const imageUrl = new URL(image);
    if (imageUrl.origin !== url.origin) fail('image OG sur une origine inattendue');
    await access(join('dist', imageUrl.pathname));
  } catch { fail('URL invalide ou image OG introuvable'); }
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  if (!blocks.length) fail('JSON-LD absent');
  for (const [, block] of blocks) {
    try {
      const data = JSON.parse(block);
      if (data['@context'] !== 'https://schema.org') fail('contexte JSON-LD invalide');
      const graph = data['@graph'] ?? [];
      const person = graph.find(node => node['@type'] === 'Person');
      const page = graph.find(node => node['@id'] === `${canonical}#webpage`);
      if (person?.['@id'] !== `${origin}/#person` || person.url !== `${origin}/a-propos/` ||
          !person.worksFor?.length || !person.sameAs?.length) fail('identité professionnelle incomplète');
      if (page?.url !== canonical || page?.author?.['@id'] !== person?.['@id']) fail('page ou auteur incohérent');
      if (canonical === `${origin}/a-propos/` &&
          (page?.['@type'] !== 'ProfilePage' || page.mainEntity?.['@id'] !== person?.['@id'])) fail('profil non relié à la personne');
      for (const node of graph) {
        if (['CreativeWork', 'BlogPosting'].includes(node['@type']) &&
            (node.author?.['@id'] !== person?.['@id'] || page?.mainEntity?.['@id'] !== node['@id'])) fail('contenu sans lien vers son auteur ou sa page');
        if (node['@type'] === 'BlogPosting' && (!node.image || !node.author || !node.datePublished || !node.mainEntityOfPage)) fail('article incomplet');
      }
    } catch { fail('JSON-LD non parsable'); }
  }
  if (file.endsWith('404.html') && !robots.includes('noindex')) fail('404 indexable');
}
const read = file => readFile(join('dist', file), 'utf8');
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const listed = new Set();
for (const url of locations(await read('sitemap-index.xml'))) {
  const name = new URL(url).pathname.slice(1);
  if (url !== `${origin}/${name}` || !/^sitemap-\d+\.xml$/.test(name)) {
    errors.push(`Sitemap inattendu : ${url}`);
    continue;
  }
  for (const entry of locations(await read(name))) {
    if (!indexable.has(entry) || listed.has(entry)) errors.push(`URL inattendue ou dupliquée dans le sitemap : ${entry}`);
    listed.add(entry);
  }
}
for (const url of indexable) if (!listed.has(url)) errors.push(`Page absente du sitemap : ${url}`);
if (!(await read('robots.txt')).includes(`Sitemap: ${origin}/sitemap-index.xml`)) errors.push('Sitemap incorrect dans robots.txt');
for (const name of ['llms.txt', 'rss.xml']) {
  const content = await read(name);
  if (!content.includes(`${origin}/`) || content.includes(oldHost)) errors.push(`${name} : domaine incorrect`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${files.length} pages vérifiées, ${listed.size} URL canoniques dans le sitemap. Profil, auteurs, robots.txt, RSS et llms.txt vérifiés.`);
