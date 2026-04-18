
import type { Order, OrderItem } from '../models/order';

export default class OrderDao {
    private db: any;

    constructor(db: any) {
        this.db = db;
    }

    getAll(): Order[] {
        const orders = this.db.prepare('SELECT * FROM orders').all() as any[];
        const items = this.db.prepare('SELECT * FROM order_items').all() as any[];

        return orders.map(order => {
            return {
                ...order,
                items: items.filter((item: any) => item.orderId === order.id).map((item: any) => ({
                    id: item.id,
                    productId: item.productId,
                    quantity: item.quantity,
                    unitPrice: item.unitPrice
                }))
            };
        });
    }

    getById(id: number): Order | null {
        const row = this.db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as any;
        if (!row) return null;
        
        const items = this.db.prepare('SELECT * FROM order_items WHERE orderId = ?').all(id) as any[];
        
        return {
            ...row,
            items: items.map(item => ({
                id: item.id,
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: item.unitPrice
            }))
        } as Order;
    }

    create(payload: Partial<Order>): Order {
        let newOrderId = 0;
        
        const transaction = this.db.transaction(() => {
            const info = this.db.prepare('INSERT INTO orders (total, createdAt, status) VALUES (@total, @createdAt, @status)').run({
                total: payload.total ?? 0,
                createdAt: payload.createdAt ?? new Date().toISOString(),
                status: payload.status ?? 'pending'
            });
            
            newOrderId = Number(info.lastInsertRowid);

            if (payload.items && payload.items.length > 0) {
                const insertItem = this.db.prepare('INSERT INTO order_items (orderId, productId, quantity, unitPrice) VALUES (@orderId, @productId, @quantity, @unitPrice)');
                for (const item of payload.items) {
                    insertItem.run({
                        orderId: newOrderId,
                        productId: item.productId,
                        quantity: item.quantity ?? 1,
                        unitPrice: item.unitPrice ?? 0
                    });
                }
            }
        });

        transaction();
        return this.getById(newOrderId) as Order;
    }

    update(id: number, payload: Partial<Order>): Order | null {
        const existing = this.getById(id);
        if (!existing) return null;

        const transaction = this.db.transaction(() => {
            this.db.prepare('UPDATE orders SET total=@total, createdAt=@createdAt, status=@status WHERE id=@id').run({
                id,
                total: payload.total ?? existing.total,
                createdAt: payload.createdAt ?? existing.createdAt,
                status: payload.status ?? existing.status
            });

            if (payload.items) {
                this.db.prepare('DELETE FROM order_items WHERE orderId = ?').run(id);
                const insertItem = this.db.prepare('INSERT INTO order_items (orderId, productId, quantity, unitPrice) VALUES (@orderId, @productId, @quantity, @unitPrice)');
                for (const item of payload.items) {
                    insertItem.run({
                        orderId: id,
                        productId: item.productId,
                        quantity: item.quantity ?? 1,
                        unitPrice: item.unitPrice ?? 0
                    });
                }
            }
        });

        transaction();
        return this.getById(id);
    }

    delete(id: number): boolean {
        const info = this.db.prepare('DELETE FROM orders WHERE id = ?').run(id);
        return info.changes > 0;
    }
}
