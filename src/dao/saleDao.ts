import Database from 'better-sqlite3';
import type { Sale } from '../models/sale';

export class SaleDao {
    private db: any;

    constructor(db: any) {
        this.db = db;
    }

    getAll(): Sale[] 
    {
        return this.db.prepare('SELECT * FROM sales').all() as Sale[];
    }

    getById(id: number): Sale | null 
    {
        const row = this.db.prepare('SELECT * FROM sales WHERE id = ?').get(id);
        return row ?? null;
    }

    create(payload: Partial<Sale>): Sale 
    {
        const info = this.db.prepare('INSERT INTO sales (orderId, productId, quantity, total, soldAt) VALUES (@orderId, @productId, @quantity, @total, @soldAt)').run({ orderId: payload.orderId ?? 0, productId: payload.productId ?? 0, quantity: payload.quantity ?? 1, total: payload.total ?? 0, soldAt: payload.soldAt ?? new Date().toISOString() });
        return { id: Number(info.lastInsertRowid), orderId: payload.orderId ?? 0, productId: payload.productId ?? 0, quantity: payload.quantity ?? 1, total: payload.total ?? 0, soldAt: payload.soldAt ?? new Date().toISOString() } as Sale;
    }

    update(id: number, payload: Partial<Sale>): Sale | null 
    {
        const existing = this.db.prepare('SELECT * FROM sales WHERE id = ?').get(id);
        if (!existing) return null;
        const updated = { ...existing, ...payload } as any;
        this.db.prepare('UPDATE sales SET orderId=@orderId, productId=@productId, quantity=@quantity, total=@total, soldAt=@soldAt WHERE id=@id').run({ id, orderId: updated.orderId, productId: updated.productId, quantity: updated.quantity, total: updated.total, soldAt: updated.soldAt });
        return updated as Sale;
    }

    delete(id: number): boolean 
    {
        const info = this.db.prepare('DELETE FROM sales WHERE id = ?').run(id);
        return info.changes > 0;
    }
}

export default SaleDao;
