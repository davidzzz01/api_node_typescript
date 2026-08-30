import type { Product } from '../models/product';
import type ProductDao from '../dao/productDao';
import type { ProductInput, ProductUpdateInput } from '../schemas/product.schema';
import type { Page } from '../schemas/pagination.schema';

export class ProductUseCase {
    constructor(private productDao: ProductDao) {}

    async list(limit: number, offset: number): Promise<Page<Product>> {
        const [data, total] = await Promise.all([
            this.productDao.getAll(limit, offset),
            this.productDao.count(),
        ]);
        return { data, limit, offset, total };
    }

    async getById(id: number): Promise<Product | null> {
        return this.productDao.getById(id);
    }

    async create(payload: ProductInput): Promise<Product> {
        return this.productDao.create(payload);
    }

    async update(id: number, payload: ProductUpdateInput): Promise<Product | null> {
        return this.productDao.update(id, payload);
    }

    async remove(id: number): Promise<boolean> {
        return this.productDao.delete(id);
    }
}
