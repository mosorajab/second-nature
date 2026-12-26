import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';
import { buildPreviews } from './previews.mjs';

const root = new URL('../', import.meta.url);
const site = 'https://2ndnature.co.za';
const siteName = 'Second Nature';
const brandPreview = site + '/assets/second-nature-share.png';
const instagram = 'https://www.instagram.com/secondnatureza/';
const shell = await readFile(new URL('scripts/storefront.template', root), 'utf8');
const app = await readFile(new URL('app.js', root), 'utf8');

// Use the same templates the storefront has always used. Skip browser startup.
const placeholder = { addEventListener() {} };
const context = createContext({ window: placeholder, document: {
  querySelector: () => placeholder,
  addEventListener() {},
} });
const browserStart = '\nstartPage();';
if (!app.trimEnd().endsWith(browserStart)) throw new Error('Storefront startup call changed');
runInContext(app.slice(0, app.lastIndexOf(browserStart)), context);
const { watches, stories, renderPage, watchPhotoUrl, watchPrice } = runInContext(
  '({ watches, stories, renderPage, watchPhotoUrl, watchPrice })', context);
const previews = runInContext('photoPreviews', context);
await buildPreviews(watches, previews, process.argv.includes('--previews'));
// The saved drawer and cart render dynamically and reuse the same cached covers.
const covers = watches.map(watch => (watch.thumbnail || watch.photos[0])[0]);
const coverPreviews = JSON.stringify([...previews].filter(([file]) => covers.includes(file)));

const organization = {
  '@type': 'OnlineStore',
  '@id': site + '/#organization',
  name: siteName,
  url: site + '/',
  logo: site + '/assets/favicon.svg',
  sameAs: [instagram],
};
const pages = [
  { path: '/', title: 'Second Nature | Vintage & Modern Watches in South Africa',
    description: 'Second Nature is an independent South African watch retailer. Shop handpicked vintage and modern watches and browse our sold archive by model and reference.',
    data: [organization, {
      '@type': 'WebSite',
      '@id': site + '/#website',
      name: siteName,
      alternateName: new URL(site).hostname,
      url: site + '/',
      publisher: { '@id': organization['@id'] },
    }] },
  { path: '/collection/', title: 'The Collection | Second Nature',
    description: 'Browse Edition 001 of the Second Nature collection, with vintage and modern watches from Casio, Swatch, Omega, Oris, Seiko, Hamilton and TAG Heuer.' },
  { path: '/available/', title: 'Watches for Sale in South Africa | Second Nature',
    description: 'Explore vintage and modern watches currently available from Second Nature in South Africa. See prices in rand, condition ratings and photos.' },
  { path: '/archive/', title: 'Sold Watch Archive | Second Nature',
    description: 'Explore sold watches from the Second Nature collection, with photos, reference numbers and specifications for Casio, Omega, Oris, Seiko, Hamilton and TAG Heuer.' },
  { path: '/services/', title: 'Watch Sourcing & Consignment South Africa | Second Nature',
    description: 'Get help finding a watch or selling one on consignment through Second Nature, an independent watch retailer in South Africa.' },
  { path: '/delivery-returns/', title: 'Delivery & Returns | Second Nature',
    description: 'See Second Nature’s South African delivery rates, how to get an international shipping quote, and how to get help with an order or return.' },
  { path: '/horology-news/', title: 'Horology News | Second Nature',
    description: 'Browse recent watch releases, reviews and watchmaking stories from the sources in Mosaic News.' },
  { path: '/cart/', title: 'Your Cart | Second Nature', noindex: true },
  { path: '/journal/', title: 'Journal | Second Nature', noindex: true },
  { path: '/services/consign/', title: 'Consign a Watch | Second Nature', noindex: true },
];

const normalizeModel = value => value.normalize('NFKC').toUpperCase().replace(/[‐‑‒–—−]/g, '-');

for (const watch of watches) {
  const path = '/watch/' + watch.id + '/';
  const url = site + path;
  const reference = watch.titleReference ?? watch.reference;
  const nameParts = normalizeModel(watch.name).match(/[A-Z0-9]+(?:[-/][A-Z0-9]+)*/g) ?? [];
  const addReference = reference && !nameParts.includes(normalizeModel(reference));
  const title = watch.name + (addReference ? ' ' + reference : '') + (watch.sold ? ' (Sold)' : '') + ' | Second Nature';
  const model = watch.name + (addReference ? ' ref. ' + reference : '');
  const availability = watch.sold ? 'Sold watch from the Second Nature archive.'
    : (watch.arrivalDate ? 'Available to request' : 'Available') + ' in South Africa for ' + watchPrice(watch) + '.';
  const description = watch.seoDescription
    ? watch.seoDescription + ' ' + availability
    : model + '. ' + availability
      + (Number.isFinite(watch.condition) ? ' View photos, specifications and the ' + watch.condition + '/10 condition rating.' : ' View photos and specifications.');
  const images = watch.photos.map(([file]) => {
    const image = watchPhotoUrl(file);
    return image.startsWith('https://') ? image : site + image;
  });
  const product = {
    '@type': 'Product',
    '@id': url + '#product',
    name: watch.name,
    url,
    image: images,
    description,
    mpn: watch.reference,
    ...(watch.brand ? { brand: { '@type': 'Brand', name: watch.brand } } : {}),
    offers: {
      '@type': 'Offer',
      url,
      price: watch.price.toFixed(2),
      priceCurrency: 'ZAR',
      seller: { '@type': 'OnlineStore', '@id': organization['@id'], name: siteName },
      itemCondition: 'https://schema.org/' + (watch.condition === 'New' ? 'NewCondition' : 'UsedCondition'),
      availability: 'https://schema.org/' + (watch.sold ? 'SoldOut' : watch.arrivalDate ? 'PreOrder' : 'InStock'),
      ...(!watch.sold && watch.arrivalDate ? { availabilityStarts: watch.arrivalDate } : {}),
    },
  };
  const list = watch.sold ? { name: 'Sold Watch Archive', item: site + '/archive/' }
    : { name: 'Available Watches', item: site + '/available/' };
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Second Nature', item: site + '/' }, list, { name: watch.name, item: url }]
      .map((entry, index) => ({ '@type': 'ListItem', position: index + 1, ...entry })),
  };
  pages.push({ path, title, description, image: images[0], data: [product, breadcrumbs] });
  if (!watch.sold) pages.push({ path: '/services/' + watch.id + '/', title: 'Buy or Enquire | ' + watch.name, noindex: true });
}

for (const story of stories) {
  pages.push({
    path: '/journal/' + story.id + '/',
    title: story.title + ' | Second Nature Journal',
    description: story.id === 'reading-a-dial'
      ? 'Learn to read a watch dial by looking at hand length, dial markings and the placement of the date window.'
      : 'Understand Second Nature’s watch condition grades, from like new to light wear, with a minimum grade of 7/10. Learn what to check in photos, service records and test results.',
  });
}

function escape(value) {
  return value.replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
}

for (const page of pages) {
  const [route, id] = page.path.split('/').slice(1);
  const canonical = site + page.path;
  const usesBrandPreview = !page.image && !page.noindex;
  const metadata = [
    '<title>' + escape(page.title) + '</title>',
    page.noindex ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + canonical + '">',
    page.description && '<meta name="description" content="' + escape(page.description) + '">',
    !page.noindex && '<meta property="og:site_name" content="' + escape(siteName) + '">',
    !page.noindex && '<meta property="og:title" content="' + escape(page.title) + '">',
    !page.noindex && '<meta property="og:description" content="' + escape(page.description) + '">',
    !page.noindex && '<meta property="og:url" content="' + canonical + '">',
    !page.noindex && '<meta property="og:image" content="' + escape(page.image || brandPreview) + '">',
    usesBrandPreview && '<meta property="og:image:type" content="image/png">',
    usesBrandPreview && '<meta property="og:image:width" content="1200">',
    usesBrandPreview && '<meta property="og:image:height" content="630">',
    usesBrandPreview && '<meta property="og:image:alt" content="Second Nature annual-ring logo">',
    page.data && '<script type="application/ld+json">' +
      JSON.stringify({ '@context': 'https://schema.org', '@graph': page.data }).replace(/</g, '\\u003c') + '</script>',
  ].filter(Boolean).join('\n  ');
  const body = renderPage(route, id);
  const pageShell = (route === 'horology-news' || page.path === '/') ? shell
    .replace("connect-src 'self' https://api.web3forms.com ", "connect-src 'self' https://api.web3forms.com https://mosaicnews.co.za ") : shell;
  const initialShell = page.path === '/' ? pageShell.replace('<body id="top">', '<body id="top" class="home-page">') : pageShell;
  const html = initialShell.replace('<!-- page metadata -->', () => metadata)
    .replace('<!-- cover previews -->', () => escape(coverPreviews))
    .replace('  <!-- home motion -->\n', page.path === '/' ? '  <script defer src="/motion.js?v=studio-edition-2"></script>\n' : '')
    .replace('<!-- page content -->', () => body);
  const directory = new URL('.' + page.path, root);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html.replace(/[ \t]+$/gm, ''));
}

const urls = pages.filter(page => !page.noindex).map(page => '  <url><loc>' + site + page.path + '</loc></url>');
await writeFile(new URL('sitemap.xml', root), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n');
await writeFile(new URL('robots.txt', root), 'User-agent: *\nAllow: /\n\nSitemap: ' + site + '/sitemap.xml\n');
