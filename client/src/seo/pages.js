// Per-page SEO: title, meta description and canonical path for every public route.
// Read by usePageMeta in the browser and by scripts/prerender.js at build time,
// which also writes sitemap.xml from this list. Titles must be unique.
import {
  outlets,
  outletPath,
  SITE_URL,
  LEGAL_NAME,
  FOUNDED,
  SOCIAL_LINKS,
  PHONE_TEL,
  EMAIL,
} from '../data/business';
import { HEAD_OFFICE } from '../data/academy';

const SUFFIX = ' | Whites & Brights';

const outletPages = Object.fromEntries(
  outlets.map((o) => [
    outletPath(o),
    {
      title: `Laundry & Dry Cleaning at ${o.name}${SUFFIX}`,
      description: `Whites & Brights ${o.name}: laundry, dry cleaning and shoe care. Open ${o.hours.days}, ${o.hours.label}. ${o.address}.`,
      outlet: o.id,
    },
  ])
);

export const PAGES = {
  '/': {
    title: 'Whites & Brights | Laundry & Dry Cleaning in Patna',
    description: 'Laundry, dry cleaning and shoe care in Patna. Free doorstep pickup and delivery from three outlets in Danapur and Phulwari Sharif.',
    organization: true,
    priority: '1.0',
  },
  '/services': {
    title: `Laundry & Dry Cleaning Prices in Patna${SUFFIX}`,
    description: 'Full Whites & Brights price list: laundry by the kilo, dry cleaning, steam press, home linen, shoes, bags and monthly plans.',
    priority: '0.9',
  },
  '/services/laundry': {
    title: `Laundry Service in Patna by the Kilo${SUFFIX}`,
    description: 'Wash & fold and wash & iron by the kilo in Patna, plus per-piece wash & iron. Prices, what is included and how to book a pickup.',
    priority: '0.9',
  },
  '/services/dry-cleaning': {
    title: `Dry Cleaning in Patna: Sarees, Suits, Lehengas${SUFFIX}`,
    description: 'Dry cleaning in Patna for sarees, lehengas, suits, sherwanis, kidswear and winter wear. Per-piece prices and how to book a pickup.',
    priority: '0.9',
  },
  '/services/shoe-care': {
    title: `Shoe Cleaning in Patna: Sneakers, Leather, Suede${SUFFIX}`,
    description: 'Shoe cleaning in Patna for sports, canvas, leather and suede shoes, heels, boots and kids shoes. Prices per pair and how to book.',
    priority: '0.9',
  },
  ...outletPages,
  '/franchise': {
    title: 'Laundry Franchise in Bihar | Cost Rs 15 Lakh + GST',
    description: 'Start a Whites & Brights Smart Laundry Point: Rs 15 lakh + 18% GST (Rs 17.7 lakh total), 300–350 sq ft, royalty 6% of monthly net profit from month 4.',
    priority: '0.9',
  },
  '/academy': {
    title: 'Laundry Training Courses in Patna | Whites & Brights Academy',
    description: 'Five hands-on laundry training programs, 10 to 60 days, taught inside working Whites & Brights outlets in Patna. Curriculum and fees.',
    priority: '0.7',
  },
  '/about': {
    title: `About Us${SUFFIX}`,
    description: `The story behind Whites & Brights, a Patna laundry brand run by ${LEGAL_NAME} since ${FOUNDED}.`,
    priority: '0.6',
  },
  '/contact': {
    title: `Contact & Book a Pickup${SUFFIX}`,
    description: 'Book a laundry pickup, ask a question or visit one of three Whites & Brights outlets in Patna. Call or WhatsApp +91 87093 19450.',
    priority: '0.8',
  },
  '/faq': {
    title: `Laundry FAQ: Pickup, Prices, Care${SUFFIX}`,
    description: 'Answers about Whites & Brights pickup and delivery, opening hours, pricing, payment, garment care and policies.',
    priority: '0.6',
  },
  '/help-center': {
    title: `Help Centre${SUFFIX}`,
    description: 'Quick actions, guides and answers for Whites & Brights customers: booking, order tracking in the app, payments and policies.',
    priority: '0.4',
  },
  '/csr': {
    title: `CSR: Do Roti Food Drives${SUFFIX}`,
    description: 'Do Roti is the Whites & Brights initiative providing fresh meals to homeless and hungry people in Patna.',
    priority: '0.4',
  },
  '/associate': {
    title: `Become an Associate${SUFFIX}`,
    description: `Partner with ${LEGAL_NAME} as a Whites & Brights associate in your area.`,
    priority: '0.4',
  },
  '/careers': {
    title: `Careers: Laundry Jobs in Patna${SUFFIX}`,
    description: 'Open roles at Whites & Brights in Patna: laundry operators and delivery riders.',
    priority: '0.5',
  },
  '/policies/privacy-policy': {
    title: `Privacy Policy${SUFFIX}`,
    description: 'How Whites & Brights collects, uses and protects your personal information.',
    priority: '0.2',
  },
  '/policies/terms-of-service': {
    title: `Terms of Service${SUFFIX}`,
    description: 'The terms that apply when you use Whites & Brights laundry and dry cleaning services.',
    priority: '0.2',
  },
  '/delete-account': {
    title: 'Delete Account | Whites and Brights',
    description: 'How to request deletion of your Whites and Brights app account and data.',
    priority: '0.2',
  },
};

// Served as 404.html with a real 404 status; never in the sitemap
export const NOT_FOUND = {
  title: `Page Not Found${SUFFIX}`,
  description: 'This page does not exist on the Whites & Brights website.',
  noindex: true,
};

export const pageFor = (pathname) => PAGES[pathname] || NOT_FOUND;
export const canonicalUrl = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/* ---------- JSON-LD ---------- */

const ORG_ID = `${SITE_URL}/#organization`;
const [headStreet, headCityPin] = HEAD_OFFICE.split(', ');

const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Whites & Brights',
  legalName: LEGAL_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.jpg`,
  foundingDate: FOUNDED,
  telephone: PHONE_TEL,
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: headStreet,
    addressLocality: 'Patna',
    postalCode: (headCityPin || '').replace(/\D/g, '') || undefined,
    addressRegion: 'Bihar',
    addressCountry: 'IN',
  },
  sameAs: SOCIAL_LINKS,
  subOrganization: outlets.map((o) => ({ '@id': `${canonicalUrl(outletPath(o))}#business` })),
});

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const localBusiness = (o) => ({
  '@context': 'https://schema.org',
  '@type': 'DryCleaningOrLaundry',
  '@id': `${canonicalUrl(outletPath(o))}#business`,
  name: `Whites & Brights — ${o.name}`,
  url: canonicalUrl(outletPath(o)),
  image: `${SITE_URL}/logo.jpg`,
  telephone: PHONE_TEL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: o.street,
    addressLocality: o.locality,
    ...(o.postalCode ? { postalCode: o.postalCode } : {}),
    addressRegion: 'Bihar',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: o.geo.lat, longitude: o.geo.lng },
  hasMap: o.mapUrl,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: o.hours.open, closes: o.hours.close },
  ],
  parentOrganization: { '@id': ORG_ID },
});

// JSON-LD objects to embed in a page's raw HTML. No review or rating markup.
export const jsonLdFor = (pathname) => {
  const page = PAGES[pathname];
  if (!page) return [];
  if (page.organization) return [organization()];
  if (page.outlet) return [localBusiness(outlets.find((o) => o.id === page.outlet))];
  return [];
};
