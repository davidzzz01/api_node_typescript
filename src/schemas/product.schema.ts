import { z } from 'zod';

export const ProductSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().optional(),
    price: z.number().positive('Price must be positive'),
    sku: z.string().optional(),
});

export const ProductUpdateSchema = ProductSchema.partial();

export type ProductInput = z.infer<typeof ProductSchema>;
export type ProductUpdateInput = z.infer<typeof ProductUpdateSchema>;
