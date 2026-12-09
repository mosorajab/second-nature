import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const mosaic = 'https://mosaicnews.co.za';
const snapshot = new URL('../data/horology-news.json', import.meta.url);
const statusFile = new URL('../data/horology-news-status.json', import.meta.url);
const maxArticles = 30;
const detailLifetime = 6 * 60 * 60 * 1000;

async function getJSON(url, timeout, attempts = 3) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(timeout), cache: 'no-store' });
      if (!response.ok) {
        const error = new Error('Mosaic News responded with HTTP ' + response.status);
        error.permanent = response.status >= 400 && response.status < 500 && ![408, 429].includes(response.status);
        throw error;
      }
      return await response.json();
    } catch (error) {
      if (error.permanent || attempt === attempts) throw error;
      console.warn('News API request failed; retrying', attempt, error.message);
      await new Promise(resolve => setTimeout(resolve, attempt * 1500));
    }
  }
}

function httpsURL(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function imageKey(value) {
  const url = new URL(value);
  const path = url.pathname
    .replace(/^\/cdn-cgi\/image\/[^/]+/, '')
    .replace(/-\d{2,5}x\d{2,5}(?=\.)/g, '')
    .replace(/-scaled(?=\.)/, '')
    .replace(/\.(?:jpe?g|png)\.webp$/i, '.webp');
  return url.hostname.replace(/^www\./, '') + path.replace(/\.(?:jpe?g|png|avif|webp)$/i, '');
}

function cleanText(value) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function blockText(block) {
  return cleanText(Array.isArray(block?.c) ? block.c.map(part => part?.v ?? '').join('') : '');
}

function shortExcerpt(value) {
  const text = cleanText(value);
  const words = text ? text.split(' ') : [];
  return words.length > 24 ? words.slice(0, 24).join(' ').replace(/[,;:]$/, '') + '…' : text;
}

function articleImages(blocks, cover) {
  const seen = new Set(cover ? [imageKey(cover)] : []);
  const images = [];
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    if (block?.t !== 'img') continue;
    const src = httpsURL(block.src);
    if (!src) continue;
    const key = imageKey(src);
    if (seen.has(key) || /(?:^|[\/_-])(?:logo|favicon|avatar|sprite|pixel|tracking)(?:[\/_.-]|$)/i.test(key)) continue;
    seen.add(key);
    const alt = cleanText(block.alt).slice(0, 180);
    const caption = blocks[index + 1]?.t === 'caption' ? shortExcerpt(blockText(blocks[index + 1])) : '';
    images.push({ src, alt, ...(caption ? { caption } : {}) });
  }
  return images;
}

// Pull out measurements explicitly identified in the article, including multi-watch stories.
function watchDetails(blocks) {
  const text = blocks.filter(block => block?.t === 'p' || block?.t === 'li').map(blockText).join('\n');
  const patterns = [
    ['Case diameter', /\b(\d{2}(?:[.,]\d)?)\s*(?:mm|millimetres?)\s+(?:in diameter|case diameter|case\b)|\bcase diameter\s*[:–-]\s*(\d{2}(?:[.,]\d)?)\s*mm/gi, 'mm'],
    ['Case thickness', /\b(\d{1,2}(?:[.,]\d)?)\s*mm\s+thick\b|\b(?:case )?thickness\s*[:–-]\s*(\d{1,2}(?:[.,]\d)?)\s*mm/gi, 'mm'],
    ['Water resistance', /\bwater[- ]resist(?:ance|ant)\s*(?:[:–-]|to|of)?\s*(\d{2,4})\s*(?:m\b|met(?:re|er)s?\b)/gi, 'm'],
    ['Power reserve', /\b(\d{2,3})\s*[-– ]?hours?\b\s*(?:of )?power reserve|\bpower reserve\s*(?:[:–-]|of)?\s*(\d{2,3})\s*hours?/gi, 'hours'],
  ];
  return patterns.flatMap(([label, pattern, unit]) => {
    const values = [...new Set([...text.matchAll(pattern)].map(match => (match[1] || match[2]) + ' ' + unit))];
    return values.length ? [{ label, value: values.slice(0, 5).join(' · ') }] : [];
  });
}

const previousFile = await readFile(snapshot, 'utf8').catch(() => '[]');
const previous = new Map(JSON.parse(previousFile).map(story => [story.id, story]));
const { articles } = await getJSON(mosaic + '/api/articles?topics=watches&limit=40', 20000);
if (!Array.isArray(articles)) throw new Error('Invalid watch news feed');
const candidates = articles.filter(item => Array.isArray(item.topics) && item.topics.includes('watches') &&
  typeof item.id === 'string' && cleanText(item.title) && cleanText(item.sourceName) &&
  httpsURL(item.link) && Number.isFinite(Date.parse(item.publishedAt)))
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const selected = [...new Map(candidates.map(article => [article.link, article])).values()].slice(0, maxArticles);
if (!selected.length) throw new Error('Mosaic News returned no valid watch stories');

async function prepare(item) {
  const story = {
    id: createHash('sha256').update(item.link).digest('hex').slice(0, 18),
    title: cleanText(item.title),
    source: cleanText(item.sourceName),
    date: new Date(item.publishedAt).toISOString(),
    url: httpsURL(item.link),
    image: httpsURL(item.image),
    summary: shortExcerpt(item.summary),
    mosaicId: item.id,
    readable: Boolean(item.readable),
  };
  if (!item.readable) return story;

  const cached = previous.get(story.id)?.reader;
  let reader = cached;
  if (!reader?.checkedAt || Date.now() - Date.parse(reader.checkedAt) >= detailLifetime) {
    try {
      const detail = await getJSON(mosaic + '/api/article?id=' + encodeURIComponent(item.id), 10000, 2);
      const blocks = Array.isArray(detail.blocks) ? detail.blocks : [];
      const lead = httpsURL(detail.leadImage);
      const images = articleImages(blocks, story.image || lead);
      const byline = cleanText(detail.byline) || cleanText(detail.article?.author);
      const excerpt = shortExcerpt(blockText(blocks.find(block => block?.t === 'p')));
      if (!cached || blocks.length || ['paywalled', 'not-allowed', 'live'].includes(detail.reason)) {
        reader = { byline, lead, images, excerpt, details: watchDetails(blocks), checkedAt: new Date().toISOString() };
      }
    } catch {
      // Use the previous preview when an individual source temporarily fails.
    }
  }
  if (reader) {
    if (!story.image) story.image = reader.lead || reader.images[0]?.src || '';
    const backup = [reader.lead, ...reader.images.map(image => image.src)].find(src => src && src !== story.image);
    if (backup) story.alternateImage = backup;
    story.reader = reader;
  }
  return story;
}

const stories = [];
for (let index = 0; index < selected.length; index += 5) {
  stories.push(...await Promise.all(selected.slice(index, index + 5).map(prepare)));
}
const output = JSON.stringify(stories, null, 2) + '\n';
if (output !== previousFile) await writeFile(snapshot, output);
const checkedAt = new Date().toISOString();
await writeFile(statusFile, JSON.stringify({ checkedAt, articleCount: stories.length, newestArticleAt: stories[0].date }, null, 2) + '\n');
console.log('Watch stories ready:', stories.length, 'with photos:', stories.reduce((total, story) => total + (story.reader?.images.length || 0), 0));
