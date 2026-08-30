import { z } from 'zod';

export const SaleSchema = z.object({
    orderId: z.number().int().positive().optional(),
    productId: z.number().int().positive(),
    quantity: z.number().int().positive().default(1),
    soldAt: z.string().datetime().optional(),
});

export const SaleUpdateSchema = SaleSchema.partial();

export type SaleInput = z.infer<typeof SaleSchema>;
export type SaleUpdateInput = z.infer<typeof SaleUpdateSchema>;
