import type Database from 'better-sqlite3';
import type { Order, OrderItem, OrderJoinRow } from '../models/order';
import { mapRowsToOrders } from '../models/order';
import type { OrderStatus } from '../schemas/order.schema';

export interface OrderItemWrite {
    productId: number;
    quantity: number;
    unitPrice: number;
}

export interface OrderPatch {
    items?: OrderItemWrite[];
    total?: number;
    status?: OrderStatus;
}

const SELECT_PAGE = `
    SELECT o.id, o.total, o.createdAt, o.status,
           i.id AS itemId, i.productId, i.quantity, i.unitPrice
    FROM (SELECT * FROM orders ORDER BY id LIMIT ? OFFSET ?) o
    LEFT JOIN order_items i ON i.orderId = o.id
    ORDER BY o.id`;

const INSERT_ITEM = 'INSERT INTO order_items (orderId, productId, quantity, unitPrice) VALUES (@orderId, @productId, @quantity, @unitPrice)';

export default class OrderDao {
    constructor(private db: Database.Database) {}

    async getAll(limit: number, offset: number): Promise<Order[]> {
        const rows = this.db.prepare<[number, number], OrderJoinRow>(SELECT_PAGE).all(limit, offset);
        return mapRowsToOrders(rows);
    }

    async count(): Promise<number> {
        const row = this.db
            .prepare<[], { total: number }>('SELECT COUNT(*) AS total FROM orders')
            .get();
        return row?.total ?? 0;
    }

    async getById(id: number): Promise<Order | null> {
        const order = this.db
            .prepare<[number], Omit<Order, 'items'>>('SELECT * FROM orders WHERE id = ?')
            .get(id);

        if (!order) return null;

        const items = this.db
            .prepare<[number], OrderItem & { id: number }>(
                'SELECT id, productId, quantity, unitPrice FROM order_items WHERE orderId = ?')
            .all(id);

        return { ...order, items };
    }

    async create(items: OrderItemWrite[], total: number): Promise<Order> {
        const insertOrder = this.db.prepare('INSERT INTO orders (total, createdAt, status) VALUES (@total, @createdAt, @status)');
        const insertItem = this.db.prepare(INSERT_ITEM);

        const id = this.db.transaction(() => {
            const info = insertOrder.run({ total, createdAt: new Date().toISOString(), status: 'pending' });
            const orderId = Number(info.lastInsertRowid);

            for (const item of items) {
                insertItem.run({ orderId, ...item });
            }

            return orderId;
        })();

        return await this.getById(id) as Order;
    }

    async update(id: number, patch: OrderPatch): Promise<Order | null> {
        const existing = await this.getById(id);
        if (!existing) return null;

        const insertItem = this.db.prepare(INSERT_ITEM);

        this.db.transaction(() => {
            this.db.prepare('UPDATE orders SET total=@total, status=@status WHERE id=@id').run({
                id,
                total: patch.total ?? existing.total,
                status: patch.status ?? existing.status,
            });

            if (patch.items) {
                this.db.prepare('DELETE FROM order_items WHERE orderId = ?').run(id);
                for (const item of patch.items) {
                    insertItem.run({ orderId: id, ...item });
                }
            }
        })();

        return this.getById(id);
    }

    async pay(id: number): Promise<Order> {
        this.db.transaction(() => {
            this.db.prepare(`
                INSERT INTO sales (orderId, productId, quantity, total, soldAt)
                SELECT orderId, productId, quantity, quantity * unitPrice, ?
                FROM order_items WHERE orderId = ?`).run(new Date().toISOString(), id);

            this.db.prepare("UPDATE orders SET status = 'paid' WHERE id = ?").run(id);
        })();

        return await this.getById(id) as Order;
    }

    async delete(id: number): Promise<boolean> {
        return this.db.prepare<[number]>('DELETE FROM orders WHERE id = ?').run(id).changes > 0;
    }
}
