import type { Request, Response } from 'express';
import { OrderUseCase } from '../usecases/orderUseCase';
import { PaginationSchema } from '../schemas/pagination.schema';

export class OrderController {
    constructor(private orderUseCase: OrderUseCase) {}

    index = async (req: Request, res: Response) => {
        const { limit, offset } = PaginationSchema.parse(req.query);
        res.json(await this.orderUseCase.list(limit, offset));
    }

    show = async (req: Request, res: Response) => {
        const order = await this.orderUseCase.getById(Number(req.params.id));
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(order);
    }

    store = async (req: Request, res: Response) => {
        res.status(201).json(await this.orderUseCase.create(req.body));
    }

    update = async (req: Request, res: Response) => {
        const order = await this.orderUseCase.update(Number(req.params.id), req.body);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(order);
    }

    pay = async (req: Request, res: Response) => {
        res.json(await this.orderUseCase.pay(Number(req.params.id)));
    }

    destroy = async (req: Request, res: Response) => {
        const removed = await this.orderUseCase.remove(Number(req.params.id));
        if (!removed) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json({ message: 'Order deleted' });
    }
}
