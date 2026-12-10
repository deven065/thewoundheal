// Runs after `vite build`:
//  1. renders every page to static HTML (search engines and link previews see real content),
//  2. writes structured data (schema.org JSON-LD) built from src/data/site.js,
//  3. writes sitemap.xml with today's date.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const serverDir = resolve(root, 'dist-server');

const { render, data } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href);
const { site, business, owner, phones, services, areas, faqs, testimonials } = data;

const base = site.url.replace(/\/$/, '');
const phone = phones.main.tel;
const visitFee = site.visitFee.replace(/[^\d.]/g, '');

const ids = {
  org: `${base}/#business`,
  site: `${base}/#website`,
  person: `${base}/#${owner.name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`,
};

const business_ = {
  '@type': 'MedicalBusiness',
  '@id': ids.org,
  name: site.name,
  ...(business.legalName ? { legalName: business.legalName } : {}),
  url: `${base}/`,
  logo: `${base}/TheWoundHeal.png`,
  image: `${base}/og-image.png`,
  description:
    `Doctor home visits, wound dressing, bandage change, bed sore care, home nursing and physiotherapy at home in ${site.city}. ` +
    `Care led by ${owner.name}.`,
  telephone: phone,
  priceRange: `${site.visitFee} per home visit`,
  currenciesAccepted: 'INR',
  address: {
    '@type': 'PostalAddress',
    ...(business.address ? { streetAddress: business.address } : {}),
    addressLocality: site.city,
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  areaServed: areas.map((name) => ({ '@type': 'Place', name: `${name}, Maharashtra` })),
  ...(business.mapUrl ? { hasMap: business.mapUrl } : {}),
  ...(business.since ? { foundingDate: String(business.since) } : {}),
  ...(business.reviewsUrl ? { sameAs: [business.reviewsUrl] } : {}),
  employee: { '@id': ids.person },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: phone,
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi', 'Marathi'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Home-care services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.text, areaServed: site.city },
      ...(s.fee
        ? { description: s.fee }
        : {
            price: visitFee,
            priceCurrency: 'INR',
            description: `${site.visitFee} home visit fee. Any materials or medicines are explained before use.`,
          }),
    })),
  },
  ...(testimonials.length
    ? {
        review: testimonials.map((t) => ({
          '@type': 'Review',
          reviewBody: t.quote,
          author: { '@type': 'Person', name: t.name },
        })),
      }
    : {}),
};

const person = {
  '@type': 'Person',
  '@id': ids.person,
  name: owner.name,
  telephone: phone,
  worksFor: { '@id': ids.org },
};

const website = {
  '@type': 'WebSite',
  '@id': ids.site,
  url: `${base}/`,
  name: site.name,
  inLanguage: 'en-IN',
  publisher: { '@id': ids.org },
};

const homeGraph = [
  business_,
  person,
  website,
  {
    '@type': 'WebPage',
    '@id': `${base}/#webpage`,
    url: `${base}/`,
    name: `Doctor Home Visit & Wound Care in ${site.city} | ${site.name}`,
    isPartOf: { '@id': ids.site },
    about: { '@id': ids.org },
    primaryImageOfPage: `${base}/og-image.png`,
    inLanguage: 'en-IN',
  },
  {
    '@type': 'FAQPage',
    '@id': `${base}/#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
];

const privacyGraph = [
  website,
  {
    '@type': 'WebPage',
    '@id': `${base}/privacy-policy#webpage`,
    url: `${base}/privacy-policy`,
    name: `Privacy Policy | ${site.name}`,
    isPartOf: { '@id': ids.site },
    inLanguage: 'en-IN',
  },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${base}/privacy-policy` },
    ],
  },
];

const jsonLd = (graph) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

function prerender(file, page, graph) {
  const path = resolve(dist, file);
  let html = readFileSync(path, 'utf8');
  for (const marker of ['<div id="root"></div>', '<!--structured-data-->']) {
    if (!html.includes(marker)) throw new Error(`${file}: missing ${marker}`);
  }
  html = html
    .replace('<div id="root"></div>', `<div id="root">${render(page)}</div>`)
    .replace('<!--structured-data-->', jsonLd(graph));
  writeFileSync(path, html);
  console.log(`prerendered ${file}`);
}

prerender('index.html', 'home', homeGraph);
prerender('privacy-policy.html', 'privacy', privacyGraph);

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${base}/`, changefreq: 'weekly', priority: '1.0' },
  { loc: `${base}/privacy-policy`, changefreq: 'yearly', priority: '0.3' },
];
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log('wrote sitemap.xml');

rmSync(serverDir, { recursive: true, force: true });
