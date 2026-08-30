import type { Request, Response } from 'express';
import { ProductUseCase } from '../usecases/productUseCase';
import { PaginationSchema } from '../schemas/pagination.schema';

export class ProductController {
    constructor(private productUseCase: ProductUseCase) {}

    index = async (req: Request, res: Response) => {
        const { limit, offset } = PaginationSchema.parse(req.query);
        res.json(await this.productUseCase.list(limit, offset));
    }

    show = async (req: Request, res: Response) => {
        const product = await this.productUseCase.getById(Number(req.params.id));
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    }

    store = async (req: Request, res: Response) => {
        res.status(201).json(await this.productUseCase.create(req.body));
    }

    update = async (req: Request, res: Response) => {
        const product = await this.productUseCase.update(Number(req.params.id), req.body);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    }

    destroy = async (req: Request, res: Response) => {
        const removed = await this.productUseCase.remove(Number(req.params.id));
        if (!removed) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted' });
    }
}
