import Database from 'better-sqlite3';
import type { Order } from '../models/order';

export default class OrderDao {
    private db: any;

    constructor(db: any) {
        this.db = db;
    }

    getAll(): Order[] 
    {
        const rows = this.db.prepare('SELECT * FROM orders').all() as any[];
        return rows.map(r => ({ ...r, productIds: r.productIds ? JSON.parse(r.productIds) : [] }));
    }

    getById(id: number): Order | null 
    {
        const row = this.db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as any;
        if (!row) return null;
        return { ...row, productIds: row.productIds ? JSON.parse(row.productIds) : [] } as Order;
    }

    create(payload: Partial<Order>): Order 
    {
        const productIds = JSON.stringify(payload.productIds ?? []);
        const info = this.db.prepare('INSERT INTO orders (productIds, total, createdAt, status) VALUES (@productIds, @total, @createdAt, @status)').run({ productIds, total: payload.total ?? 0, createdAt: payload.createdAt ?? new Date().toISOString(), status: payload.status ?? 'pending' });
        return { id: Number(info.lastInsertRowid), productIds: payload.productIds ?? [], total: payload.total ?? 0, createdAt: payload.createdAt ?? new Date().toISOString(), status: payload.status ?? 'pending' } as Order;
    }

    update(id: number, payload: Partial<Order>): Order | null 
    {
        const existing = this.db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as any;
        if (!existing) return null;
        const productIds = JSON.stringify(payload.productIds ?? JSON.parse(existing.productIds ?? '[]'));
        const updated = { ...existing, ...payload, productIds } as any;
        this.db.prepare('UPDATE orders SET productIds=@productIds, total=@total, createdAt=@createdAt, status=@status WHERE id=@id').run({ id, productIds: updated.productIds, total: updated.total, createdAt: updated.createdAt, status: updated.status });
        updated.productIds = JSON.parse(updated.productIds);
        return updated as Order;
    }

    delete(id: number): boolean
    {
        const info = this.db.prepare('DELETE FROM orders WHERE id = ?').run(id);
        return info.changes > 0;
    }
}

