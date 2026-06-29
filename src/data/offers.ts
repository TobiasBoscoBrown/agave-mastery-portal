export type TierId = 'self' | 'dwy' | 'dfy';

export type Offer = {
  id: TierId;
  name: string;
  price: number;
  priceLabel: string;
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  ctaRoute: string;
  highlighted?: boolean;
  badge?: string;
};

export const offers: Offer[] = [
  {
    id: 'self',
    name: 'Agave Mastery — Self-Serve',
    price: 1500,
    priceLabel: '$1,500',
    tagline: 'The complete program, at your pace.',
    description: 'Seventeen years of expertise distilled into a self-paced curriculum you keep for life.',
    features: [
      '5 modules · 17 in-depth lessons',
      'Lifetime access to all future updates',
      'Downloadable worksheets & references',
      'Private member portal & progress tracking',
      'Certificate of completion',
    ],
    cta: 'Enroll now',
    ctaRoute: '/checkout',
    highlighted: true,
    badge: 'Most popular',
  },
  {
    id: 'dwy',
    name: 'Done-With-You Advisory',
    price: 50000,
    priceLabel: '$50,000',
    tagline: 'We build your program together.',
    description: 'A hands-on engagement: we co-design your tasting program, portfolio, or import strategy alongside your team.',
    features: [
      'Everything in Self-Serve',
      '12 weeks of 1:1 advisory sessions',
      'Custom portfolio & sourcing strategy',
      'Staff training curriculum',
      'Direct producer introductions',
    ],
    cta: 'Apply for advisory',
    ctaRoute: '/apply?tier=dwy',
  },
  {
    id: 'dfy',
    name: 'Done-For-You Partnership',
    price: 200000,
    priceLabel: '$200,000',
    tagline: 'We build the entire operation for you.',
    description: 'A full turnkey engagement — sourcing, compliance, brand, and program — delivered end to end by our team.',
    features: [
      'Everything in Done-With-You',
      'End-to-end import & compliance setup',
      'Curated portfolio sourced & negotiated',
      'Brand & program design delivered',
      'Ongoing retained partnership',
    ],
    cta: 'Request partnership',
    ctaRoute: '/apply?tier=dfy',
  },
];

export function offerById(id: TierId): Offer {
  return offers.find((o) => o.id === id) ?? offers[0];
}
