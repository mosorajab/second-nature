import { readFile, writeFile } from 'node:fs/promises';

const endpoint = 'https://mosaicnews.co.za/api/articles?topics=watches&limit=24';
const snapshot = new URL('../data/horology-news.json', import.meta.url);
const response = await fetch(endpoint, { signal: AbortSignal.timeout(45000) });
if (!response.ok) throw new Error('Mosaic News responded with HTTP ' + response.status);

const { articles } = await response.json();
const httpsURL = value => {
  try { return new URL(value).protocol === 'https:' ? value : ''; }
  catch { return ''; }
};
const items = articles.filter(item => item.topics?.includes('watches') &&
  typeof item.title === 'string' && item.title.trim() &&
  typeof item.sourceName === 'string' && item.sourceName.trim() &&
  httpsURL(item.link) && Number.isFinite(Date.parse(item.publishedAt)))
  .map(item => ({
    title: item.title.trim(),
    source: item.sourceName,
    date: new Date(item.publishedAt).toISOString(),
    url: item.link,
    image: httpsURL(item.image),
  })).sort((a, b) => b.date.localeCompare(a.date));
const unique = [...new Map(items.map(item => [item.url, item])).values()].sort((a, b) => b.date.localeCompare(a.date));
if (!unique.length) throw new Error('Mosaic News returned no valid watch stories');
const output = JSON.stringify(unique, null, 2) + '\n';
if (output !== await readFile(snapshot, 'utf8').catch(() => '')) await writeFile(snapshot, output);
console.log('Watch stories ready:', unique.length);
