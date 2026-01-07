
import { Testimonial, FAQItem } from './types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah M.',
    location: 'Wrexham',
    rating: 5,
    text: 'The best restaurant in Wrexham. Every dish was packed with flavour and beautifully presented.',
    type: 'Dine-In'
  },
  {
    id: '2',
    name: 'James L.',
    location: 'Gresford',
    rating: 5,
    text: 'Fantastic tapas, friendly staff, and a clean environment. Perfect for family dinners.',
    type: 'Family Dinner'
  },
  {
    id: '3',
    name: 'Priya K.',
    location: 'Wrexham',
    rating: 5,
    text: 'Easy online booking and amazing food. This is our go-to family restaurant in Wrexham.',
    type: 'Online Booking'
  },
  {
    id: '4',
    name: 'Emily R.',
    location: 'Wrexham',
    rating: 5,
    text: 'Hands down the best restaurant in Wrexham. Every dish was outstanding.',
    type: 'Dine-In'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Do you accept online bookings?',
    answer: 'Yes, our online booking system is available 24/7 for your convenience.'
  },
  {
    question: 'Are you suitable for families?',
    answer: 'Absolutely. We’re a welcoming family restaurant in Wrexham with options for all ages.'
  },
  {
    question: 'Do you offer takeaway or food delivery in Wrexham?',
    answer: 'Selected dishes are available for takeaway. Delivery options may vary, please check our booking portal.'
  },
  {
    question: 'Where are you located?',
    answer: '6 Church St, Wrexham LL13 8LS, United Kingdom.'
  },
  {
    question: 'Do you cater for special occasions?',
    answer: 'Yes, contact us for group bookings, birthday celebrations, or any special event.'
  },
  {
    question: 'Is walk-in dining available?',
    answer: 'Yes, we welcome walk-ins, but booking is highly recommended during busy weekend hours.'
  }
];
