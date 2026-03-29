import Database from 'better-sqlite3';
import type { Product } from '../models/product';

export class ProductDao {
    private db: any;

    constructor(db: any) {
        this.db = db;
    }


    getAll(): Product[] 
    {
        const stmt = this.db.prepare('SELECT * FROM products');
        return stmt.all() as Product[];
    }

    getById(id: number): Product | null 
    {
        const row = this.db.prepare('SELECT * FROM products WHERE id = ?').get(id);
        return row ?? null;
    }

    create(payload: Partial<Product>): Product 
    {
        const insert = this.db.prepare('INSERT INTO products (name, description, price, sku) VALUES (@name, @description, @price, @sku)');
        const info = insert.run({ name: payload.name ?? '', description: payload.description ?? null, price: payload.price ?? 0, sku: payload.sku ?? null });
        return { id: Number(info.lastInsertRowid), name: payload.name ?? '', description: payload.description, price: payload.price ?? 0, sku: payload.sku } as Product;
    }

    update(id: number, payload: Partial<Product>): Product | null 
    {
        const existing = this.db.prepare('SELECT * FROM products WHERE id = ?').get(id);
        if (!existing) return null;
        const updated = { ...existing, ...payload } as any;
        this.db.prepare('UPDATE products SET name=@name, description=@description, price=@price, sku=@sku WHERE id=@id').run({ id, name: updated.name, description: updated.description, price: updated.price, sku: updated.sku });
        return updated as Product;
    }

    delete(id: number): boolean 
    {
        const info = this.db.prepare('DELETE FROM products WHERE id = ?').run(id);
        return info.changes > 0;
    }
}

export default ProductDao;
