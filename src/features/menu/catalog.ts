import * as z from 'zod/mini';

const product = z.object({
  id: z.string().check(z.regex(/^[a-z0-9-]+$/)),
  name: z.string().check(z.minLength(1)),
  category: z.string().check(z.minLength(1)),
  price: z.nullable(z.int().check(z.nonnegative())),
  description: z.string().check(z.minLength(1)),
  detailsVerified: z.optional(z.boolean()),
  spice: z.int().check(z.gte(0), z.lte(3)),
  scene: z.string().check(z.minLength(1)),
  available: z.boolean(),
  variants: z._default(z.array(z.string().check(z.minLength(1))), []),
  model: z.optional(z.string()),
}).check(z.refine((item) => (!item.available || item.price !== null) && new Set(item.variants).size === item.variants.length));
export type Product = z.infer<typeof product>;

export const categories = ['Steam & Fire', 'Choila & Sadeko', 'Street Crunch', 'Sweet & Pantry', 'Culinary showcase'] as const;
const [steam, choila, street, sweet, showcase] = categories;
export const explicitlyVegetarianProductIds: ReadonlySet<string> = new Set(['veg-momo', 'veg-fried-rice']);
export const recipeVerification = 'Descriptions and spice levels are editorial estimates pending kitchen verification.';

const entries: (Omit<Product, 'available' | 'variants'> & Partial<Pick<Product, 'available' | 'variants'>>)[] = [
  { id: 'chicken-momo', name: 'Chicken Momo', category: steam, price: 700, description: 'Hand-pleated steamed dumplings with a savory chicken filling and bright tomato achar.', spice: 1, scene: 'momo' },
  { id: 'veg-momo', name: 'Veg. Momo', category: steam, price: 600, description: 'Soft, hand-folded dumplings filled with seasoned vegetables.', spice: 1, scene: 'momo' },
  { id: 'veg-fried-rice', name: 'Veg. Fried Rice', category: steam, price: 600, description: 'Wok-tossed rice with vegetables and savory seasoning.', spice: 1, scene: 'rice' },
  { id: 'chicken-choila', name: 'Chicken Choila', category: choila, price: 700, description: 'Smoky chicken tossed with aromatic Nepali spices.', spice: 3, scene: 'grill' },
  { id: 'soyabean-choila', name: 'Soyabean Choila', category: choila, price: 600, description: 'Soyabeans with the bold, smoky seasoning of choila.', spice: 3, scene: 'crunch' },
  { id: 'alu-sadeko', name: 'Alu Sadeko', category: choila, price: 400, description: 'Tender potatoes tossed with spice and citrus.', spice: 2, scene: 'grill' },
  { id: 'wai-wai-sadeko', name: 'Wai Wai Sadeko', category: choila, price: 150, description: 'Crunchy noodles tossed in the Nepali sadeko style.', spice: 2, scene: 'crunch' },
  { id: 'chatpate', name: 'Chatpate', category: street, price: 450, description: 'Tangy puffed-rice street snack with crunch and heat. Choose a dry or wet mix.', spice: 3, scene: 'crunch', variants: ['Dry', 'Wet'] },
  { id: 'panipuri', name: 'Panipuri', category: street, price: 400, description: 'Crisp hollow shells with a punchy, tangy spiced water.', spice: 2, scene: 'puri' },
  { id: 'white-laphing', name: 'White Laphing', category: street, price: 250, description: 'Cool, silky starch rolls with a sharp, spicy dressing.', spice: 3, scene: 'rolls' },
  { id: 'samosa', name: 'Samosa (1 pc.)', category: street, price: 100, description: 'Golden pastry wrapped around a warmly spiced filling.', spice: 1, scene: 'pastry' },
  { id: 'yomari', name: 'Yomari (2 pcs.)', category: sweet, price: 300, description: 'A traditional Newa sweet with a steamed rice-flour shell.', spice: 0, scene: 'yomari' },
  { id: 'chilly-oil', name: 'Chilly Oil', category: sweet, price: 400, description: 'House-made chilly oil with a toasted, fragrant finish.', spice: 3, scene: 'jar' },
  { id: 'dal-bhat', name: 'Dal Bhat', category: showcase, price: null, description: 'A staple meal of steamed rice, lentils and seasonal accompaniments.', spice: 1, scene: 'thali' },
  { id: 'sekuwa', name: 'Sekuwa', category: showcase, price: null, description: 'Nepali grilled skewers marinated in aromatic spices.', spice: 2, scene: 'skewers' },
  { id: 'thukpa', name: 'Thukpa', category: showcase, price: null, description: 'A warming Himalayan noodle soup.', spice: 1, scene: 'soup' },
  { id: 'sel-roti', name: 'Sel Roti', category: showcase, price: null, description: 'A delicately sweet, crisp rice-flour ring often made for festivals.', spice: 0, scene: 'rings' },
  { id: 'chatamari', name: 'Chatamari', category: showcase, price: null, description: 'A thin Newa rice crepe with savory toppings.', spice: 1, scene: 'crepe' },
];

export const catalogSchema = z.array(product).check(z.minLength(1), z.refine((items) => new Set(items.map((item) => item.id)).size === items.length));
export const catalog = catalogSchema.parse(entries.map((item) => ({ ...item, available: item.available ?? (item.price !== null) })));
const productsById = new Map(catalog.map((item) => [item.id, item]));
export const findProduct = (id: string) => productsById.get(id);
export function filterProducts(items: readonly Product[], category: string) {
  if (category === 'All') return items;
  if (category === 'Vegetarian') return items.filter((item) => explicitlyVegetarianProductIds.has(item.id));
  return items.filter((item) => item.category === category);
}
