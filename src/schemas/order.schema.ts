import { z } from 'zod';

export const OrderStatusSchema = z.enum(['pending', 'paid', 'shipped', 'cancelled']);

export const OrderItemSchema = z.object({
    productId: z.number().int().positive(),
    quantity: z.number().int().positive().default(1),
});

export const OrderSchema = z.object({
    items: z.array(OrderItemSchema).min(1, 'Order must have at least one item'),
});

export const OrderUpdateSchema = z.object({
    items: z.array(OrderItemSchema).min(1).optional(),
    status: OrderStatusSchema.optional(),
});

export type OrderStatus = z.infer<typeof OrderStatusSchema>;
export type OrderItemInput = z.infer<typeof OrderItemSchema>;
export type OrderInput = z.infer<typeof OrderSchema>;
export type OrderUpdateInput = z.infer<typeof OrderUpdateSchema>;
