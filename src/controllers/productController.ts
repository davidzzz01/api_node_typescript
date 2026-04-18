import type { Request, Response } from 'express';
import { ProductUseCase } from '../usecases/productUseCase';

export class ProductController {
    constructor(private productUseCase: ProductUseCase) {}

    index = async (req: Request, res: Response) => {
        const products = this.productUseCase.list();
        res.json(products);
    }

    show = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const product = this.productUseCase.getById(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    }

    store = async (req: Request, res: Response) => {
        const payload = req.body;
        const product = this.productUseCase.create(payload);
        res.status(201).json(product);
    }

    update = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const payload = req.body;
        const product = this.productUseCase.update(id, payload);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    }

    destroy = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const ok = this.productUseCase.remove(id);
        if (ok) {
            return res.json({ message: 'Product deleted' });
        }
        res.status(404).json({ message: 'Product not found' });
    }
}
