import { z } from 'zod';

export const PaginationSchema = z.object({
    limit: z.coerce.number().int().positive().max(100).default(20),
    offset: z.coerce.number().int().nonnegative().default(0),
});

export type Pagination = z.infer<typeof PaginationSchema>;

export interface Page<T> {
    data: T[];
    limit: number;
    offset: number;
    total: number;
}
