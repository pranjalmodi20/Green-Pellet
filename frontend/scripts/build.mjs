import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const output = resolve('dist');
await build({ build: { manifest: true } });
const template = await readFile(join(output, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(output, '.vite/manifest.json'), 'utf8'));
const serverBuild = await mkdtemp(resolve('node_modules/.green-prerender-'));

function routeAssets(entry) {
  const links = new Set();
  const visited = new Set();
  function collect(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const asset = manifest[key];
    if (!asset) throw new Error(`Missing client build entry: ${key}`);

    links.add(`<link rel="modulepreload" crossorigin href="/${asset.file}">`);
    asset.css?.forEach(css => links.add(`<link rel="stylesheet" crossorigin href="/${css}">`));
    asset.imports?.forEach(collect);
  }
  collect(entry);
  return [...links].filter(link => !template.includes(link)).join('\n  ');
}

try {
  await build({
    build: {
      ssr: 'src/prerender.jsx',
      outDir: serverBuild,
      copyPublicDir: false,
    },
  });
  const { pages, prerender } = await import(pathToFileURL(join(serverBuild, 'prerender.mjs')));
  await writeFile(join(output, 'app.html'), template);
  for (const page of pages) {
    const markup = await prerender(page);
    let html = template.replace('<div id="root"></div>', () => (
      `<div id="root" data-route="${page.path}">${markup}</div>`
    ));
    html = html.replace('</head>', () => `  ${routeAssets(page.file)}\n</head>`);
    await writeFile(join(output, page.output), html);
  }
  console.log(`Prerendered ${pages.length} public pages.`);
} finally {
  await rm(serverBuild, { recursive: true, force: true });
}
