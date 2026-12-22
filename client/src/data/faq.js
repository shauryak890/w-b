import { PiClockLight, PiTShirtLight, PiCurrencyInrLight, PiShieldCheckLight } from 'react-icons/pi';
import { startingPrice } from './services';
import { PICKUP_NOTE } from './business';

export const faqCategories = [
  {
    id: 'service',
    title: 'Service & timing',
    icon: PiClockLight,
    questions: [
      {
        q: 'What are your operating hours?',
        a: 'Monday to Saturday. Sona Market is open 9 AM to 7 PM; R.K. Puram and Phulwari Sharif are open 9 AM to 9 PM. All outlets are closed on Sunday.',
      },
      {
        q: 'How long does the service take?',
        a: 'Standard turnaround is 48 hours (72–96 hours for woollens and leather jackets). Express is ready the same or next day and costs 60% more than the regular price (a ₹99 item becomes ₹158), and same-day ironing is 20% extra.',
      },
      {
        q: 'Do you offer pickup and delivery?',
        a: `${PICKUP_NOTE} Book through the app, on WhatsApp, or by calling us.`,
      },
    ],
  },
  {
    id: 'care',
    title: 'Garment care',
    icon: PiTShirtLight,
    questions: [
      {
        q: 'How do you handle delicate items?',
        a: 'Delicate items get special attention and are cleaned according to their care labels, using the right method and gentle detergents.',
      },
      {
        q: 'What if something gets damaged?',
        a: 'We have a comprehensive insurance policy and will reimburse you for any damage that occurs while your garments are in our care.',
      },
      {
        q: 'Do you handle stain removal?',
        a: 'Yes. We specialise in stain removal and choose the technique based on the type of stain and fabric.',
      },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing & payment',
    icon: PiCurrencyInrLight,
    questions: [
      {
        q: 'How is pricing calculated?',
        a: `Everyday laundry is charged by the kilo (from ${startingPrice('laundry-by-kg').price}/kg). Dry cleaning, steam press, shoes and household items are priced per piece. The full price list is on our Services page.`,
      },
      {
        q: 'What payment methods do you accept?',
        a: 'UPI and cash. Business accounts can be billed monthly.',
      },
      {
        q: 'Do you offer any discounts?',
        a: 'New customers get 25% off their first order. You also get 15% off around your birthday and 10% off around your anniversary (once a year each), and monthly subscription plans cost less than regular prices.',
      },
    ],
  },
  {
    id: 'policies',
    title: 'Policies & security',
    icon: PiShieldCheckLight,
    questions: [
      {
        q: 'What is your privacy policy?',
        a: 'We protect your personal information and never share it with third parties. See our full privacy policy for details.',
      },
      {
        q: 'How do I track my order?',
        a: 'Every order gets a unique ID, and you can follow its status live in the Whites & Brights app.',
      },
      {
        q: 'What is your lost item policy?',
        a: 'We keep detailed records of every item and follow procedures to prevent loss. Any lost item is covered by our insurance.',
      },
    ],
  },
];
