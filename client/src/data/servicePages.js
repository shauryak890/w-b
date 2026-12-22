// Dedicated pages for the three core services. Prices are looked up from
// data/services.js (the approved price list) so the copy can't drift from it.
import { categories, formatPrice } from './services';
import { PICKUP_NOTE, PHONE_DISPLAY } from './business';

const category = (id) => categories.find((c) => c.id === id);
const table = (catId, title) => category(catId).tables.find((t) => t.title === title);

// "₹109" for an exact item name in a category; throws if the item disappears
const price = (catId, name) => {
  const item = category(catId).tables.flatMap((t) => t.items).find((i) => i.name === name);
  if (!item) throw new Error(`servicePages: no price for "${name}" in ${catId}`);
  return formatPrice(item.price);
};
const lowest = (items) => formatPrice(Math.min(...items.map((i) => i.price)));

const BOOKING = `Message us on WhatsApp or call ${PHONE_DISPLAY}, or book in the Whites & Brights app.`;
const PICKUP_FAQ = { q: 'Do you pick up and deliver?', a: `${PICKUP_NOTE} ${BOOKING}` };

const laundryPerKg = table('laundry-by-kg', 'Per kilogram');
const laundryPiece = table('laundry-by-kg', 'Wash & iron, per piece');
const footwear = table('shoes-bags', 'Footwear');
const bags = table('shoes-bags', 'Bags & accessories');

export const servicePages = {
  laundry: {
    path: '/services/laundry',
    eyebrow: 'Laundry · Patna',
    h1: 'Laundry service in Patna, by the kilo',
    intro: `Everyday clothes washed, dried and folded, or washed and ironed. Wash & fold is ${price('laundry-by-kg', 'Wash & Fold')} a kg and wash & iron ${price('laundry-by-kg', 'Wash & Iron')} a kg.`,
    category: 'laundry-by-kg',
    tables: [laundryPerKg, laundryPiece],
    faqs: [
      {
        q: 'How is laundry priced?',
        a: `By weight: wash & fold ${price('laundry-by-kg', 'Wash & Fold')}/kg, wash & iron ${price('laundry-by-kg', 'Wash & Iron')}/kg, premium laundry ${price('laundry-by-kg', 'Premium Laundry')}/kg and woollen laundry ${price('laundry-by-kg', 'Woollen Laundry')}/kg. You can also have single items washed and ironed, from ${lowest(laundryPiece.items)} a piece.`,
      },
      { q: 'How long does woollen laundry take?', a: 'Woollen laundry takes 72 hours.' },
      PICKUP_FAQ,
      {
        q: 'Where can I drop off laundry?',
        a: 'At any of our three outlets in Patna: Sona Market and R.K. Puram in Danapur, and Phulwari Sharif. All are open Monday to Saturday.',
      },
    ],
  },
  'dry-cleaning': {
    path: '/services/dry-cleaning',
    eyebrow: 'Dry cleaning · Patna',
    h1: 'Dry cleaning in Patna for sarees, suits and lehengas',
    intro: `Per-piece dry cleaning for formal wear, ethnic wear, kidswear and winter wear. A shirt is ${price('dry-cleaning', 'Shirt')}, a plain saree ${price('dry-cleaning', 'Saree · Plain')} and a 2-piece suit ${price('dry-cleaning', 'Suit (2 piece) · Coat + trouser')}.`,
    category: 'dry-cleaning',
    tables: category('dry-cleaning').tables,
    faqs: [
      {
        q: 'How much does dry cleaning cost?',
        a: `It's priced per piece. For example: shirt, T-shirt or trousers ${price('dry-cleaning', 'Shirt')}, kurta ${price('dry-cleaning', 'Kurta')}, 2-piece suit ${price('dry-cleaning', 'Suit (2 piece) · Coat + trouser')} a set, blazer or coat ${price('dry-cleaning', 'Blazer / Jacket / Coat')}. The full list is on this page.`,
      },
      {
        q: 'Do you dry clean sarees, lehengas and sherwanis?',
        a: `Yes. Sarees start at ${price('dry-cleaning', 'Saree · Plain')} (${price('dry-cleaning', 'Saree · Banarasi / pure silk')} for Banarasi or pure silk), lehengas at ${price('dry-cleaning', 'Lehenga · Normal')} a set (${price('dry-cleaning', 'Lehenga · Heavy / bridal')} heavy or bridal), and sherwanis at ${price('dry-cleaning', 'Sherwani · Normal')} (${price('dry-cleaning', 'Sherwani · Bridal')} bridal).`,
      },
      {
        q: 'Do you clean winter wear and jackets?',
        a: `Yes. Sweaters and cardigans are ${price('dry-cleaning', 'Sweater / Cardigan')}, shawls ${price('dry-cleaning', 'Shawl (woollen)')} and winter jackets ${price('dry-cleaning', 'Winter jacket')}. Leather jackets are ${price('dry-cleaning', 'Leather jacket')} and take 96 hours.`,
      },
      PICKUP_FAQ,
    ],
  },
  'shoe-care': {
    path: '/services/shoe-care',
    eyebrow: 'Shoe care · Patna',
    h1: 'Shoe cleaning in Patna',
    intro: `Deep cleaning for sports, canvas, leather and suede shoes, heels, boots and kids shoes, priced per pair from ${lowest(footwear.items)}.`,
    category: 'shoes-bags',
    tables: [footwear, bags],
    faqs: [
      {
        q: 'How much does shoe cleaning cost?',
        a: `Per pair: canvas shoes ${price('shoes-bags', 'Canvas shoes')}, formal shoes ${price('shoes-bags', 'Formal shoes')}, sports shoes ${price('shoes-bags', 'Sports shoes')}, suede shoes ${price('shoes-bags', 'Suede shoes')}, heels ${price('shoes-bags', 'Heels (ladies)')} and leather shoes ${price('shoes-bags', 'Leather shoes')}. Kids sports shoes are ${price('shoes-bags', 'Kids sports shoes')} and crocs or clogs ${price('shoes-bags', 'Crocs / clogs')}.`,
      },
      {
        q: 'Which shoes can you clean?',
        a: 'Sports shoes, canvas shoes, leather and suede shoes, formal shoes, boots, designer shoes, heels, kids sports shoes, and crocs or clogs.',
      },
      {
        q: 'Do you clean bags as well?',
        a: `Yes: handbags from ${price('shoes-bags', 'Handbag (small)')}, backpacks ${price('shoes-bags', 'Backpack')}, school bags ${price('shoes-bags', 'School bag')} and wallets or belts ${price('shoes-bags', 'Wallet / Belt')}.`,
      },
      PICKUP_FAQ,
    ],
  },
};

export const servicePageList = Object.entries(servicePages).map(([id, p]) => ({ id, path: p.path, label: p.h1 }));
