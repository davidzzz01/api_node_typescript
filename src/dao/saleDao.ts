import type Database from 'better-sqlite3';
import type { Sale } from '../models/sale';

export interface SaleWrite {
    orderId: number | null;
    productId: number;
    quantity: number;
    total: number;
    soldAt: string;
}

export class SaleDao {
    constructor(private db: Database.Database) {}

    async getAll(limit: number, offset: number): Promise<Sale[]> {
        return this.db
            .prepare<[number, number], Sale>('SELECT * FROM sales ORDER BY id LIMIT ? OFFSET ?')
            .all(limit, offset);
    }

    async count(): Promise<number> {
        const row = this.db
            .prepare<[], { total: number }>('SELECT COUNT(*) AS total FROM sales')
            .get();
        return row?.total ?? 0;
    }

    async getById(id: number): Promise<Sale | null> {
        return this.db
            .prepare<[number], Sale>('SELECT * FROM sales WHERE id = ?')
            .get(id) ?? null;
    }

    async create(payload: SaleWrite): Promise<Sale> {
        const info = this.db
            .prepare('INSERT INTO sales (orderId, productId, quantity, total, soldAt) VALUES (@orderId, @productId, @quantity, @total, @soldAt)')
            .run(payload);

        return { ...payload, id: Number(info.lastInsertRowid) };
    }

    async update(id: number, payload: Partial<SaleWrite>): Promise<Sale | null> {
        const existing = await this.getById(id);
        if (!existing) return null;

        const updated: Sale = { ...existing, ...payload };
        const info = this.db
            .prepare('UPDATE sales SET orderId=@orderId, productId=@productId, quantity=@quantity, total=@total, soldAt=@soldAt WHERE id=@id')
            .run({
                id,
                orderId: updated.orderId,
                productId: updated.productId,
                quantity: updated.quantity,
                total: updated.total,
                soldAt: updated.soldAt,
            });

        return info.changes > 0 ? updated : null;
    }

    async delete(id: number): Promise<boolean> {
        return this.db.prepare<[number]>('DELETE FROM sales WHERE id = ?').run(id).changes > 0;
    }
}

export default SaleDao;
