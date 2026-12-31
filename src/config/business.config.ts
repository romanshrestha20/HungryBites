import * as z from 'zod/mini';
import { webLink } from '../shared/format';

const details = z.optional(z.string().check(z.trim(), z.minLength(1)));
const publicLink = z.optional(z.string().check(z.refine((value) => Boolean(webLink(value)))));

const businessSchema = z.object({
  availability: z.enum(['unconfirmed', 'open', 'closed']),
  deliveryZones: z.array(z.string().check(z.trim(), z.minLength(1))),
  operatingHours: details,
  pickupAddress: details,
  phone: details,
  email: z.optional(z.email()),
  instagram: publicLink,
  wolt: publicLink,
  orderEndpoint: publicLink,
  deliveryFee: details,
  minimumOrder: details,
  preparationEstimate: details,
  deliveryEstimate: details,
  reviewFields: z.object({ name: z.boolean(), instructions: z.boolean() }),
});

export type Business = z.infer<typeof businessSchema>;

export const business = businessSchema.parse({
  availability: 'unconfirmed',
  deliveryZones: ['Kallio', 'Punavuori', 'Kamppi', 'Töölö', 'Pasila', 'Myyrmäki'],
  reviewFields: { name: false, instructions: false },
});
