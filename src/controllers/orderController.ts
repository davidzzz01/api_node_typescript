import type { Request, Response } from 'express';
import { OrderUseCase } from '../usecases/orderUseCase';

export class OrderController {
    constructor(private orderUseCase: OrderUseCase) {}

    index = async (req: Request, res: Response) => {
        const orders = this.orderUseCase.list();
        res.json(orders);
    }

    show = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const order = this.orderUseCase.getById(id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(order);
    }

    store = async (req: Request, res: Response) => {
        const payload = req.body;
        const order = this.orderUseCase.create(payload);
        res.status(201).json(order);
    }

    update = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const payload = req.body;
        const order = this.orderUseCase.update(id, payload);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(order);
    }

    destroy = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const ok = this.orderUseCase.remove(id);
        if (ok) {
            return res.json({ message: 'Order deleted' });
        }
        res.status(404).json({ message: 'Order not found' });
    }
}
