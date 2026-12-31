interface Brand {
  name: string;
  logoPath?: string;
  city: string;
  coordinates: string;
  headline: readonly [string, string];
  description: string;
  currency: string;
  locale: string;
}

export const brand: Brand = {
  name: 'Hungry Bites',
  city: 'Helsinki',
  coordinates: '60°10′ N  24°56′ E',
  headline: ['Big flavours.', 'Kathmandu soul.'],
  description: 'Authentic Nepali street food. Opening soon in Helsinki.',
  currency: 'EUR',
  locale: 'en-IE',
};
