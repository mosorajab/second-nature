import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const mosaic = 'https://mosaicnews.co.za';
const snapshot = new URL('../data/horology-news.json', import.meta.url);
const maxArticles = 20;

async function getJSON(url, timeout) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw new Error('Mosaic News responded with HTTP ' + response.status);
  return response.json();
}

function httpsURL(value) {
  try { return new URL(value).protocol === 'https:' ? value : ''; }
  catch { return ''; }
}

const { articles } = await getJSON(mosaic + '/api/articles?topics=watches&limit=40', 45000);
const candidates = articles.filter(item => item.topics?.includes('watches') &&
  typeof item.id === 'string' && typeof item.title === 'string' && item.title.trim() &&
  typeof item.sourceName === 'string' && item.sourceName.trim() &&
  httpsURL(item.link) && Number.isFinite(Date.parse(item.publishedAt)))
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const seen = new Set();
const selected = [];
for (const article of candidates) {
  if (seen.has(article.link)) continue;
  seen.add(article.link);
  selected.push(article);
  if (selected.length === maxArticles) break;
}
if (!selected.length) throw new Error('Mosaic News returned no valid watch stories');

async function prepare(item) {
  const story = {
    id: createHash('sha256').update(item.link).digest('hex').slice(0, 18),
    title: item.title.trim(),
    source: item.sourceName,
    date: new Date(item.publishedAt).toISOString(),
    url: item.link,
    image: httpsURL(item.image),
    summary: typeof item.summary === 'string' ? item.summary : '',
  };
  if (!item.readable) return story;
  try {
    const detail = await getJSON(mosaic + '/api/article?id=' + encodeURIComponent(item.id), 14000);
    const leadImage = httpsURL(detail.leadImage);
    if (!story.image) story.image = leadImage;
    else if (leadImage && leadImage !== story.image) story.alternateImage = leadImage;
    if (!story.summary && Array.isArray(detail.blocks)) {
      const firstParagraph = detail.blocks.find(block => block.t === 'p' && Array.isArray(block.c));
      const words = firstParagraph?.c.map(part => typeof part.v === 'string' ? part.v : '')
        .join('').trim().split(/\s+/) || [];
      story.summary = words.slice(0, 20).join(' ') + (words.length > 20 ? '…' : '');
    }
    // Use full text only when Mosaic identifies it as syndicated in the feed.
    if (detail.via === 'feed' && Array.isArray(detail.blocks)) {
      story.body = detail.blocks.filter(block => ['p', 'h', 'quote', 'li'].includes(block.t) && Array.isArray(block.c))
        .map(block => ({
          kind: block.t,
          text: block.c.map(part => typeof part.v === 'string' ? part.v : '').join('').trim(),
        })).filter(block => block.text);
    }
  } catch {
    // A single publisher failure still leaves its feed metadata readable.
  }
  return story;
}

const stories = [];
for (let index = 0; index < selected.length; index += 5) {
  stories.push(...await Promise.all(selected.slice(index, index + 5).map(prepare)));
}
const output = JSON.stringify(stories, null, 2) + '\n';
if (output !== await readFile(snapshot, 'utf8').catch(() => '')) await writeFile(snapshot, output);
console.log('Watch stories ready:', stories.length, 'with thumbnails:', stories.filter(story => story.image).length);
