import type Database from 'better-sqlite3';
import type { Product, ProductRow } from '../models/product';
import { mapRowToProduct } from '../models/product';
import type { ProductInput, ProductUpdateInput } from '../schemas/product.schema';

export class ProductDao {
    constructor(private db: Database.Database) {}

    async getAll(limit: number, offset: number): Promise<Product[]> {
        return this.db
            .prepare<[number, number], ProductRow>('SELECT * FROM products ORDER BY id LIMIT ? OFFSET ?')
            .all(limit, offset)
            .map(mapRowToProduct);
    }

    async count(): Promise<number> {
        const row = this.db
            .prepare<[], { total: number }>('SELECT COUNT(*) AS total FROM products')
            .get();
        return row?.total ?? 0;
    }

    async getById(id: number): Promise<Product | null> {
        const row = this.db
            .prepare<[number], ProductRow>('SELECT * FROM products WHERE id = ?')
            .get(id);

        return row ? mapRowToProduct(row) : null;
    }

    async create(payload: ProductInput): Promise<Product> {
        const info = this.db
            .prepare('INSERT INTO products (name, description, price, sku) VALUES (@name, @description, @price, @sku)')
            .run({
                name: payload.name,
                description: payload.description ?? null,
                price: payload.price,
                sku: payload.sku ?? null,
            });

        return { ...payload, id: Number(info.lastInsertRowid) };
    }

    async update(id: number, payload: ProductUpdateInput): Promise<Product | null> {
        const existing = await this.getById(id);
        if (!existing) return null;

        const updated: Product = { ...existing, ...payload };
        const info = this.db
            .prepare('UPDATE products SET name=@name, description=@description, price=@price, sku=@sku WHERE id=@id')
            .run({
                id,
                name: updated.name,
                description: updated.description ?? null,
                price: updated.price,
                sku: updated.sku ?? null,
            });

        return info.changes > 0 ? updated : null;
    }

    async delete(id: number): Promise<boolean> {
        return this.db.prepare<[number]>('DELETE FROM products WHERE id = ?').run(id).changes > 0;
    }
}

export default ProductDao;
