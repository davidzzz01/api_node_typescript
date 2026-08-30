import type { Order, OrderItem } from '../models/order';
import { calculateTotal, canBePaid } from '../models/order';
import type OrderDao from '../dao/orderDao';
import type ProductDao from '../dao/productDao';
import type { OrderItemInput, OrderInput, OrderUpdateInput } from '../schemas/order.schema';
import type { Page } from '../schemas/pagination.schema';
import { AppError } from '../errors';

export class OrderUseCase {
    constructor(private orderDao: OrderDao, private productDao: ProductDao) {}

    async list(limit: number, offset: number): Promise<Page<Order>> {
        const [data, total] = await Promise.all([
            this.orderDao.getAll(limit, offset),
            this.orderDao.count(),
        ]);
        return { data, limit, offset, total };
    }

    async getById(id: number): Promise<Order | null> {
        return this.orderDao.getById(id);
    }

    async create(input: OrderInput): Promise<Order> {
        const items = await this.priceItems(input.items);
        return this.orderDao.create(items, calculateTotal(items));
    }

    async update(id: number, input: OrderUpdateInput): Promise<Order | null> {
        if (!input.items) {
            return this.orderDao.update(id, { status: input.status });
        }

        const items = await this.priceItems(input.items);
        return this.orderDao.update(id, { items, total: calculateTotal(items), status: input.status });
    }

    async pay(id: number): Promise<Order> {
        const order = await this.orderDao.getById(id);
        if (!order) throw new AppError(404, 'Order not found');
        if (!canBePaid(order)) throw new AppError(409, `Order is already ${order.status}`);

        return this.orderDao.pay(id);
    }

    async remove(id: number): Promise<boolean> {
        return this.orderDao.delete(id);
    }

    private async priceItems(items: OrderItemInput[]): Promise<OrderItem[]> {
        return Promise.all(items.map(async item => {
            const product = await this.productDao.getById(item.productId);
            if (!product) throw new AppError(400, `Product ${item.productId} not found`);

            return { ...item, unitPrice: product.price };
        }));
    }
}
