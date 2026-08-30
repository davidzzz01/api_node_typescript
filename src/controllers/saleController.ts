import type { Request, Response } from 'express';
import { SaleUseCase } from '../usecases/saleUseCase';
import { PaginationSchema } from '../schemas/pagination.schema';

export class SaleController {
    constructor(private saleUseCase: SaleUseCase) {}

    index = async (req: Request, res: Response) => {
        const { limit, offset } = PaginationSchema.parse(req.query);
        res.json(await this.saleUseCase.list(limit, offset));
    }

    show = async (req: Request, res: Response) => {
        const sale = await this.saleUseCase.getById(Number(req.params.id));
        if (!sale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json(sale);
    }

    store = async (req: Request, res: Response) => {
        res.status(201).json(await this.saleUseCase.create(req.body));
    }

    update = async (req: Request, res: Response) => {
        const sale = await this.saleUseCase.update(Number(req.params.id), req.body);
        if (!sale) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json(sale);
    }

    destroy = async (req: Request, res: Response) => {
        const removed = await this.saleUseCase.remove(Number(req.params.id));
        if (!removed) {
            return res.status(404).json({ message: 'Sale not found' });
        }
        res.json({ message: 'Sale deleted' });
    }
}
