import type { Request, Response } from '../types/request';
import { repos } from '../services/dataService';
import { list, getById, create, update, remove, ProductRepo } from '../useCases/productUseCase';

const ProductController = {
    async index(req: Request, res: Response) {
        const products = list(repos.product as ProductRepo);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(products));
    },

    async show(req: Request, res: Response) {
        const id = Number(req.params?.id);
        const product = getById(repos.product as ProductRepo, id);
        if (!product) {
            res.writeHead(404);
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(product));
    },

    async store(req: Request, res: Response) {
        const payload = req.body;
        const product = create(repos.product as ProductRepo, payload);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(product));
    },

    async update(req: Request, res: Response) {
        const id = Number(req.params?.id);
        const payload = req.body;
        const product = update(repos.product as ProductRepo, id, payload);
        if (!product) {
            res.writeHead(404);
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(product));
    },

    async destroy(req: Request, res: Response) {
        const id = Number(req.params?.id);
        console.log('[productController.destroy] id=', id);
        const ok = remove(repos.product as ProductRepo, id);
        if (ok) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Product deleted' }));
            return;
        }
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Product not found' }));
    }
};

export default ProductController;
