import type { Product } from '../models/product';
import ProductDao from '../dao/productDao';

export class ProductUseCase {
    constructor(private productDao: ProductDao) {}

    list(): Product[] {
        return this.productDao.getAll();
    }

    getById(id: number): Product | null {
        return this.productDao.getById(id);
    }

    create(payload: Partial<Product>): Product {
        return this.productDao.create(payload);
    }

    update(id: number, payload: Partial<Product>): Product | null {
        return this.productDao.update(id, payload);
    }

    remove(id: number): boolean {
        return this.productDao.delete(id);
    }
}
