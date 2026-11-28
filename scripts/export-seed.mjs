import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';

const result = await build({
  entryPoints: ['src/data/seed.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  target: 'node20',
});

const code = result.outputFiles[0].text;
const module = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const payload = {
  villages: module.seedVillages,
  listings: module.seedListings,
  articles: module.seedArticles,
  photos: module.seedPhotos,
  mapPoints: module.seedMapPoints,
  stats: module.seedStats,
  culture: module.seedCulture,
  timeline: module.seedTimeline,
  submissions: [],
};

await writeFile('server/seed-data.json', `${JSON.stringify(payload, null, 2)}\n`);
console.log(`Wrote server/seed-data.json (${Object.values(payload).reduce((total, items) => total + items.length, 0)} records)`);
