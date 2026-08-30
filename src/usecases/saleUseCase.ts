import type { Sale } from '../models/sale';
import { calculateSaleTotal } from '../models/sale';
import type SaleDao from '../dao/saleDao';
import type ProductDao from '../dao/productDao';
import type { SaleInput, SaleUpdateInput } from '../schemas/sale.schema';
import type { Page } from '../schemas/pagination.schema';
import { AppError } from '../errors';

export class SaleUseCase {
    constructor(private saleDao: SaleDao, private productDao: ProductDao) {}

    async list(limit: number, offset: number): Promise<Page<Sale>> {
        const [data, total] = await Promise.all([
            this.saleDao.getAll(limit, offset),
            this.saleDao.count(),
        ]);
        return { data, limit, offset, total };
    }

    async getById(id: number): Promise<Sale | null> {
        return this.saleDao.getById(id);
    }

    async create(input: SaleInput): Promise<Sale> {
        const product = await this.productDao.getById(input.productId);
        if (!product) throw new AppError(400, `Product ${input.productId} not found`);

        return this.saleDao.create({
            orderId: input.orderId ?? null,
            productId: input.productId,
            quantity: input.quantity,
            total: calculateSaleTotal(product.price, input.quantity),
            soldAt: input.soldAt ?? new Date().toISOString(),
        });
    }

    async update(id: number, input: SaleUpdateInput): Promise<Sale | null> {
        const existing = await this.saleDao.getById(id);
        if (!existing) return null;

        const productId = input.productId ?? existing.productId;
        const quantity = input.quantity ?? existing.quantity;

        const product = await this.productDao.getById(productId);
        if (!product) throw new AppError(400, `Product ${productId} not found`);

        return this.saleDao.update(id, {
            orderId: input.orderId ?? existing.orderId,
            productId,
            quantity,
            total: calculateSaleTotal(product.price, quantity),
            soldAt: input.soldAt ?? existing.soldAt,
        });
    }

    async remove(id: number): Promise<boolean> {
        return this.saleDao.delete(id);
    }
}
