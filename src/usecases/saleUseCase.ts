import type { Sale } from '../models/sale';
import SaleDao from '../dao/saleDao';

export class SaleUseCase {
    constructor(private saleDao: SaleDao) {}

    list(): Sale[] {
        return this.saleDao.getAll();
    }

    getById(id: number): Sale | null {
        return this.saleDao.getById(id);
    }

    create(payload: Partial<Sale>): Sale {
        return this.saleDao.create(payload);
    }

    update(id: number, payload: Partial<Sale>): Sale | null {
        return this.saleDao.update(id, payload);
    }

    remove(id: number): boolean {
        return this.saleDao.delete(id);
    }
}
