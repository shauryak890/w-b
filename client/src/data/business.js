// Single source of truth for Whites & Brights business facts shown across the site.
// Ratings and review counts mirror the Google Maps listings (Oct 2026). Opening hours,
// ownership and the pickup wording were confirmed by the owner on 22 Dec 2026.

export const PHONE_DISPLAY = '+91 87093 19450';
export const PHONE_TEL = '+918709319450';
export const EMAIL = 'info@whitesandbrights.com';
export const WHATSAPP_BASE = 'https://wa.me/918709319450';
export const WHATSAPP_URL =
  WHATSAPP_BASE + '?text=' +
  encodeURIComponent('Hello, I would like to book a pickup with Whites and Brights');
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.whitesandbrights.app';
// Owner's approved wording (22 Dec 2026)
// The minimum order and distance limit are not published yet.
export const PICKUP_NOTE = 'Free doorstep pickup and delivery. A minimum order applies for distant addresses.';

export const SITE_URL = 'https://whitesandbrights.com';
export const LEGAL_NAME = 'WNB Cleantech Pvt Ltd';
export const FOUNDED = '2024';
export const SOCIAL_LINKS = ['https://www.facebook.com/share/19RzE26f5Q/', 'https://www.instagram.com/whitesandbrights.in/'];

export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/Whites+and+Brights+laundry+Patna';

export const outlets = [
  {
    id: 'danapur',
    slug: 'danapur-sona-market',
    name: 'Sona Market, Danapur',
    area: 'Danapur',
    address: 'Sona Market, Cantt Road, in front of Danapur Club, Danapur, Patna - 801105',
    street: 'Sona Market, Cantt Road, in front of Danapur Club',
    locality: 'Danapur, Patna',
    postalCode: '801105',
    geo: { lat: 25.6060973, lng: 85.0373998 },
    hours: { days: 'Monday to Saturday', open: '09:00', close: '19:00', label: '9 AM – 7 PM' },
    mapUrl: 'https://maps.app.goo.gl/Q2hPJ1jRe2eEW4D66',
    rating: 4.9,
    reviews: 36,
    closes: '7 pm',
  },
  {
    id: 'phulwari',
    slug: 'phulwari-sharif',
    name: 'Anandmai Colony, Phulwari Sharif',
    area: 'Phulwari Sharif',
    address: 'Anandmai Colony, beside Canara Bank, Phulwari Sharif, Patna - 800002',
    street: 'Anandmai Colony, beside Canara Bank',
    locality: 'Phulwari Sharif, Patna',
    postalCode: '800002',
    geo: { lat: 25.5794375, lng: 85.0860625 },
    hours: { days: 'Monday to Saturday', open: '09:00', close: '21:00', label: '9 AM – 9 PM' },
    mapUrl: 'https://maps.app.goo.gl/Bpq5nYxFDE7kg3Vy8',
    rating: 5.0,
    reviews: 55,
    closes: '9 pm',
  },
  {
    id: 'rkpuram',
    slug: 'danapur-rk-puram',
    name: 'R.K. Puram, Danapur',
    area: 'Khagaul Road',
    address: 'Kalawati Complex, Ward-2, R.K. Puram, near Dream Jewel Apartment Mandir, Khagaul Road, Danapur - 801503',
    street: 'Kalawati Complex, Ward-2, R.K. Puram, near Dream Jewel Apartment Mandir, Khagaul Road',
    locality: 'Danapur, Patna',
    postalCode: '801503',
    geo: { lat: 25.614934, lng: 85.0405576 },
    hours: { days: 'Monday to Saturday', open: '09:00', close: '21:00', label: '9 AM – 9 PM' },
    mapUrl: 'https://maps.app.goo.gl/1zTQ136dYz3fJzeLA',
    rating: 4.8,
    reviews: 13,
    closes: '9 pm',
  },
];

export const outletPath = (o) => `/outlets/${o.slug}`;

export const TOTAL_REVIEWS = outlets.reduce((n, o) => n + o.reviews, 0);
export const AVG_RATING = (
  outlets.reduce((n, o) => n + o.rating * o.reviews, 0) / TOTAL_REVIEWS
).toFixed(1);

// Short excerpts from public Google reviews (spelling typos corrected only)
export const reviews = [
  {
    name: 'Meena Singh',
    outlet: 'Sona Market',
    when: '6 months ago',
    text: 'Very affordable rate and super service for laundry and dry cleaning at Patna and Danapur. Free pickup and delivery from doorstep. Very good executive.',
  },
  {
    name: 'Mohit Khatri',
    outlet: 'Phulwari Sharif',
    when: '2 weeks ago',
    text: 'Best place for washing clothes and shoes with care.',
  },
  {
    name: 'Nitish Raj',
    outlet: 'Phulwari Sharif',
    when: '2 weeks ago',
    text: 'Super.. best in town.',
  },
  {
    name: 'Rajveer Rathore',
    outlet: 'Sona Market',
    when: '5 months ago',
    text: 'Best rate. Best dry cleaning and shoe cleaning. Free pickup and delivery. Recommend.',
  },
  {
    name: 'Mugdha Rao',
    outlet: 'Phulwari Sharif',
    when: 'a week ago',
    text: 'Wonderful service!',
  },
];
