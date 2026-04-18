import { z } from 'zod';

export const ProductSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
    price: z.number().positive("Price must be positive"),
    sku: z.string().optional(),
});

export const OrderItemSchema = z.object({
    productId: z.number().int().positive(),
    quantity: z.number().int().positive().default(1),
    unitPrice: z.number().positive(),
});

export const OrderSchema = z.object({
    items: z.array(OrderItemSchema).optional(),
    total: z.number().nonnegative().optional(),
    status: z.enum(['pending', 'paid', 'shipped', 'cancelled']).optional(),
});

export const SaleSchema = z.object({
    orderId: z.number().int().positive().optional(),
    productId: z.number().int().positive(),
    quantity: z.number().int().positive().default(1),
    total: z.number().nonnegative(),
    soldAt: z.string().datetime().optional(),
});
