import type { PhotoAsset } from '../../shared/media/Photo';

const momo: PhotoAsset = {
  src: '/images/storefront/momo-840.webp',
  width: 840,
  height: 554,
  variants: [480, 840, 1280].map((width) => ({ src: `/images/storefront/momo-${width}.webp`, width })),
  alt: 'Steamed Nepali momos in a bowl with red and yellow dipping sauces',
  position: '62% 56%',
};

const panipuri: PhotoAsset = {
  src: '/images/storefront/panipuri-480.webp',
  width: 480,
  height: 640,
  variants: [{ src: '/images/storefront/panipuri-480.webp', width: 480 }, { src: '/images/storefront/panipuri-720.webp', width: 720 }],
  alt: 'Crisp pani puri shells filled and garnished with herbs',
  position: '50% 47%',
};

const samosa: PhotoAsset = {
  src: '/images/storefront/samosa-360.webp',
  width: 360,
  height: 540,
  variants: [{ src: '/images/storefront/samosa-360.webp', width: 360 }, { src: '/images/storefront/samosa-540.webp', width: 540 }],
  alt: 'Two golden samosas held against a yellow backdrop',
  position: '50% 62%',
};

const photos = new Map<string, PhotoAsset>([
  ['chicken-momo', momo], ['panipuri', panipuri], ['samosa', samosa],
]);

export const productPhoto = (id: string) => photos.get(id);
