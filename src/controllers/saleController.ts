import type { Request, Response } from '../types/request';
import { repos } from '../services/dataService';
import { list, getById, create, update, remove, SaleRepo } from '../useCases/saleUseCase';

const SaleController = {
    async index(req: Request, res: Response) {
        const sales = list(repos.sale as SaleRepo);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(sales));
    },

    async show(req: Request, res: Response) {
        const id = Number(req.params?.id);
        const sale = getById(repos.sale as SaleRepo, id);
        if (!sale) {
            res.writeHead(404);
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(sale));
    },

    async store(req: Request, res: Response) {
        const payload = req.body;
        const sale = create(repos.sale as SaleRepo, payload);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(sale));
    },

    async update(req: Request, res: Response) {
        const id = Number(req.params?.id);
        const payload = req.body;
        const sale = update(repos.sale as SaleRepo, id, payload);
        if (!sale) {
            res.writeHead(404);
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(sale));
    },

    async destroy(req: Request, res: Response) {
        const id = Number(req.params?.id);
        console.log('[saleController.destroy] id=', id);
        const ok = remove(repos.sale as SaleRepo, id);
        if (ok) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Sale deleted' }));
            return;
        }
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Sale not found' }));
    }
};

export default SaleController;
