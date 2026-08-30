import type { ProductInput } from '../schemas/product.schema';

export interface Product extends ProductInput {
    id: number;
}

export interface ProductRow {
    id: number;
    name: string;
    description: string | null;
    price: number;
    sku: string | null;
}

export function mapRowToProduct(row: ProductRow): Product {
    return {
        id: row.id,
        name: row.name,
        description: row.description ?? undefined,
        price: row.price,
        sku: row.sku ?? undefined,
    };
}
