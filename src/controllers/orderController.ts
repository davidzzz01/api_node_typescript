import type { Request, Response } from '../types/request';
import { repos } from '../services/dataService';
import { list, getById, create, update, remove, OrderRepo } from '../useCases/orderUseCase';

const OrderController = {
    async index(req: Request, res: Response) {
        const orders = list(repos.order as OrderRepo);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(orders));
    },

    async show(req: Request, res: Response) {
        const id = Number(req.params?.id);
        const order = getById(repos.order as OrderRepo, id);
        if (!order) {
            res.writeHead(404);
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(order));
    },

    async store(req: Request, res: Response) {
        const payload = req.body;
        const order = create(repos.order as OrderRepo, payload);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(order));
    },

    async update(req: Request, res: Response) {
        const id = Number(req.params?.id);
        const payload = req.body;
        const order = update(repos.order as OrderRepo, id, payload);
        if (!order) {
            res.writeHead(404);
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(order));
    },

    async destroy(req: Request, res: Response) {
        const id = Number(req.params?.id);
        console.log('[orderController.destroy] id=', id);
        const ok = remove(repos.order as OrderRepo, id);
        if (ok) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Order deleted' }));
            return;
        }
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Order not found' }));
    }
};

export default OrderController;
