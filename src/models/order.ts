import type { OrderItemInput, OrderStatus } from '../schemas/order.schema';

export interface OrderItem extends OrderItemInput {
    id?: number;
    unitPrice: number;
}

export interface Order {
    id: number;
    items: OrderItem[];
    total: number;
    createdAt: string;
    status: OrderStatus;
}

export interface OrderJoinRow {
    id: number;
    total: number;
    createdAt: string;
    status: OrderStatus;
    itemId: number | null;
    productId: number | null;
    quantity: number | null;
    unitPrice: number | null;
}

export function calculateTotal(items: OrderItem[]): number {
    return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function canBePaid(order: Order): boolean {
    return order.status === 'pending';
}

export function mapRowsToOrders(rows: OrderJoinRow[]): Order[] {
    const orders: Order[] = [];

    for (const row of rows) {
        let current = orders[orders.length - 1];

        if (!current || current.id !== row.id) {
            current = {
                id: row.id,
                total: row.total,
                createdAt: row.createdAt,
                status: row.status,
                items: [],
            };
            orders.push(current);
        }

        if (row.itemId !== null) {
            current.items.push({
                id: row.itemId,
                productId: row.productId as number,
                quantity: row.quantity as number,
                unitPrice: row.unitPrice as number,
            });
        }
    }

    return orders;
}
