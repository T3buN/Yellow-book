import { z } from 'zod';

export const YellowBookEntrySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Business name is required'),
  category: z.string().min(1, 'Category is required'),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().min(0),
  priceRange: z.string(),
  address: z.string().min(1, 'Address is required'),
  phone: z.string().min(1, 'Phone is required'),
  image: z.string().url().optional(),
  tags: z.array(z.string()).default([]),
  distance: z.string().optional(),
  description: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type YellowBookEntry = z.infer<typeof YellowBookEntrySchema>;

export const CreateYellowBookEntrySchema = YellowBookEntrySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateYellowBookEntry = z.infer<typeof CreateYellowBookEntrySchema>;
