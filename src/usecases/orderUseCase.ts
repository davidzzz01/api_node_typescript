import type { Order } from '../models/order';
import OrderDao from '../dao/orderDao';

export class OrderUseCase {
    constructor(private orderDao: OrderDao) {}

    list(): Order[] {
        return this.orderDao.getAll();
    }

    getById(id: number): Order | null {
        return this.orderDao.getById(id);
    }

    create(payload: Partial<Order>): Order {
        return this.orderDao.create(payload);
    }

    update(id: number, payload: Partial<Order>): Order | null {
        return this.orderDao.update(id, payload);
    }

    remove(id: number): boolean {
        return this.orderDao.delete(id);
    }
}
