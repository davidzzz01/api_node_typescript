import type { Request, Response } from 'express';
import { SaleUseCase } from '../usecases/saleUseCase';

export class SaleController {
    constructor(private saleUseCase: SaleUseCase) {}

    index = async (req: Request, res: Response) => {
        const sales = this.saleUseCase.list();
        res.json(sales);
    }

    show = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const sale = this.saleUseCase.getById(id);
        if (!sale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json(sale);
    }

    store = async (req: Request, res: Response) => {
        const payload = req.body;
        const sale = this.saleUseCase.create(payload);
        res.status(201).json(sale);
    }

    update = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const payload = req.body;
        const sale = this.saleUseCase.update(id, payload);
        if (!sale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json(sale);
    }

    destroy = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const ok = this.saleUseCase.remove(id);
        if (ok) {
            return res.json({ message: 'Sale deleted' });
        }
        res.status(404).json({ message: 'Sale not found' });
    }
}
