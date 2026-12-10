import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const site = 'https://2ndnature.co.za';
const instagram = 'https://www.instagram.com/secondnature.co.za/';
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
const { watches, stories, renderPage, watchPhotoUrl } = runInContext('({ watches, stories, renderPage, watchPhotoUrl })', context);

const organization = {
  '@type': 'Organization',
  '@id': site + '/#organization',
  name: 'Second Nature',
  url: site + '/',
  sameAs: [instagram],
};
const pages = [
  { path: '/', title: 'Vintage & Modern Watches South Africa | Second Nature',
    description: 'Second Nature is an independent South African watch retailer. Explore handpicked vintage and modern watches, our sold archive, and watch sourcing and consignment.',
    data: [organization, { '@type': 'WebSite', name: 'Second Nature', url: site + '/' }] },
  { path: '/collection/', title: 'The Collection | Second Nature',
    description: 'Browse Edition 001 of the Second Nature collection, with vintage and modern watches from Casio, Swatch, Omega, Oris, Seiko, Hamilton and TAG Heuer.' },
  { path: '/available/', title: 'Vintage & Modern Watches in Stock | Second Nature',
    description: 'Explore vintage and modern watches currently available from Second Nature in South Africa. See prices in rand, condition ratings and photos.' },
  { path: '/archive/', title: 'Sold Watch Archive | Second Nature',
    description: 'Explore sold watches from the Second Nature collection, with photos, reference numbers and specifications for Casio, Omega, Oris, Seiko, Hamilton and TAG Heuer.' },
  { path: '/services/', title: 'Watch Sourcing & Consignment South Africa | Second Nature',
    description: 'Get help finding a watch or selling one on consignment through Second Nature, an independent watch retailer in South Africa.' },
  { path: '/horology-news/', title: 'Horology News | Second Nature',
    description: 'Browse recent watch releases, reviews and watchmaking stories from the sources in Mosaic News.' },
  { path: '/journal/', title: 'Journal | Second Nature', noindex: true },
  { path: '/services/consign/', title: 'Consign a Watch | Second Nature', noindex: true },
];

for (const watch of watches) {
  const path = '/watch/' + watch.id + '/';
  const url = site + path;
  const title = watch.name + ' ' + watch.reference + (watch.sold ? ' (Sold)' : '') + ' | Second Nature';
  const description = watch.name + ' ref. ' + watch.reference + '. '
    + (watch.sold ? 'Sold watch from the Second Nature archive.' : 'Available from Second Nature in South Africa for ' + 'R' + watch.price.toFixed(2) + '.')
    + (Number.isFinite(watch.condition) ? ' View photos, specifications and the ' + watch.condition + '/10 condition rating.' : ' View photos and specifications.');
  const images = watch.photos.map(([file]) => {
    const image = watchPhotoUrl(file === 'swatch-london-1948-display.svg' ? 'swatch-london-1948-cutout.webp' : file);
    return image.startsWith('https://') ? image : site + image;
  });
  const product = {
    '@type': 'Product',
    name: watch.name,
    url,
    image: images,
    description,
    mpn: watch.reference,
    offers: {
      '@type': 'Offer',
      url,
      price: watch.price.toFixed(2),
      priceCurrency: 'ZAR',
      itemCondition: 'https://schema.org/' + (watch.condition === 'New' ? 'NewCondition' : 'UsedCondition'),
      availability: 'https://schema.org/' + (watch.sold ? 'SoldOut' : 'InStock'),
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
      : 'Learn what to look for in a pre-owned watch condition report, from clear photographs to documented service history.',
  });
}

function escape(value) {
  return value.replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
}

for (const page of pages) {
  const [route, id] = page.path.split('/').slice(1);
  const canonical = site + page.path;
  const metadata = [
    '<title>' + escape(page.title) + '</title>',
    page.noindex ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + canonical + '">',
    page.description && '<meta name="description" content="' + escape(page.description) + '">',
    !page.noindex && '<meta property="og:title" content="' + escape(page.title) + '">',
    !page.noindex && '<meta property="og:description" content="' + escape(page.description) + '">',
    !page.noindex && '<meta property="og:url" content="' + canonical + '">',
    page.image && '<meta property="og:image" content="' + page.image + '">',
    page.data && '<script type="application/ld+json">' +
      JSON.stringify({ '@context': 'https://schema.org', '@graph': page.data }).replace(/</g, '\\u003c') + '</script>',
  ].filter(Boolean).join('\n  ');
  const body = renderPage(route, id);
  const pageShell = (route === 'horology-news' || page.path === '/') ? shell
    .replace("connect-src 'self' https://api.web3forms.com;", "connect-src 'self' https://api.web3forms.com https://mosaicnews.co.za;")
    .replace(/\/app\.js\?v=[^\"]+/, '/app.js?v=inventory-ltp-v007l-sold-20261210')
    .replace(/\/style\.css\?v=[^\"]+/, '/style.css?v=transparent-footer-20261209') : shell;
  const initialShell = page.path === '/' ? pageShell
    .replace('<body id="top">', '<body id="top" class="home-page">')
    .replace(/\/style\.css\?v=[^"]+/, '/style.css?v=clean-home-load-20261209') : pageShell;
  const displayShell = ['/', '/collection/', '/available/', '/watch/swatch-london-1948/'].includes(page.path)
    ? initialShell.replace(/\/app\.js\?v=[^"]+/, '/app.js?v=swatch-london-cutout-20261210') : initialShell;
  const storyShell = page.path === '/' ? displayShell
    .replace(/\/style\.css\?v=[^"]+/, '/style.css?v=home-section-spacing-20261210')
    .replace(/\/app\.js\?v=[^"]+/, '/app.js?v=our-story-20261210') : displayShell;
  const purchaseShell = route === 'watch' && watches.some(watch => watch.id === id && !watch.sold)
    ? storyShell.replace(/\/style\.css\?v=[^"]+/, '/style.css?v=editorial-watch-actions-20261210')
      .replace(/\/app\.js\?v=[^"]+/, '/app.js?v=editorial-watch-actions-20261210') : storyShell;
  const sharedActionsShell = purchaseShell
    .replace(/\/style\.css\?v=[^"]+/, '/style.css?v=editorial-checkout-saved-20261210')
    .replace(/\/app\.js\?v=[^"]+/, '/app.js?v=inventory-casio-v007d-price-20261210');
  const inventoryShell = ['/collection/', '/archive/', '/watch/omega-swatch-moonswatch-mission-to-the-sun-so33j100/'].includes(page.path)
    ? sharedActionsShell.replace(/\/app\.js\?v=[^"]+/, '/app.js?v=inventory-casio-v007d-price-20261210') : sharedActionsShell;
  const html = inventoryShell.replace('<!-- page metadata -->', () => metadata)
    .replace('<!-- page content -->', () => body);
  const directory = new URL('.' + page.path, root);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html.replace(/[ \t]+$/gm, ''));
}

const urls = pages.filter(page => !page.noindex).map(page => '  <url><loc>' + site + page.path + '</loc></url>');
await writeFile(new URL('sitemap.xml', root), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n');
await writeFile(new URL('robots.txt', root), 'User-agent: *\nAllow: /\n\nSitemap: ' + site + '/sitemap.xml\n');
