import Database from 'better-sqlite3';
import { createSqliteService, getDaosFromService } from './sqliteService';
import type { Product } from '../models/product';
import type { Order } from '../models/order';
import type { Sale } from '../models/sale';

class InMemoryService {
    private products: Product[] = [];
    private orders: Order[] = [];
    private sales: Sale[] = [];
    private productSeq = 1;
    private orderSeq = 1;
    private saleSeq = 1;

    // Products
    getProducts(): Product[] { return this.products.slice(); }
    createProduct(p: Partial<Product>): Product {
        const item: Product = { id: this.productSeq++, name: p.name ?? '', description: p.description ?? '', price: p.price ?? 0, sku: p.sku ?? null } as Product;
        this.products.push(item);
        return item;
    }
    updateProduct(id: number, p: Partial<Product>): Product | null {
        const idx = this.products.findIndex(x => x.id === id);
        if (idx === -1) return null;
        this.products[idx] = { ...this.products[idx], ...p } as Product;
        return this.products[idx];
    }
    deleteProduct(id: number): boolean {
        const idx = this.products.findIndex(x => x.id === id);
        if (idx === -1) return false;
        this.products.splice(idx, 1);
        return true;
    }

    // Orders
    getOrders(): Order[] { return this.orders.slice(); }
    createOrder(o: Partial<Order>): Order {
        const item: Order = { id: this.orderSeq++, productIds: o.productIds ?? [], total: o.total ?? 0, createdAt: o.createdAt ?? new Date().toISOString(), status: o.status ?? 'pending' } as Order;
        this.orders.push(item);
        return item;
    }
    updateOrder(id: number, o: Partial<Order>): Order | null {
        const idx = this.orders.findIndex(x => x.id === id);
        if (idx === -1) return null;
        this.orders[idx] = { ...this.orders[idx], ...o } as Order;
        return this.orders[idx];
    }
    deleteOrder(id: number): boolean {
        const idx = this.orders.findIndex(x => x.id === id);
        if (idx === -1) return false;
        this.orders.splice(idx, 1);
        return true;
    }

    getSales(): Sale[] { return this.sales.slice(); }
    createSale(s: Partial<Sale>): Sale {
        const item: Sale = { id: this.saleSeq++, 
                orderId: s.orderId ?? 0,
                productId: s.productId ?? 0, 
                quantity: s.quantity ?? 1,
                total: s.total ?? 0,
                soldAt: s.soldAt ?? new Date().toISOString() } as Sale;
        this.sales.push(item);
        return item;
    }
    updateSale(id: number, s: Partial<Sale>): Sale | null {
        const idx = this.sales.findIndex(x => x.id === id);
        if (idx === -1) return null;
        this.sales[idx] = { ...this.sales[idx], ...s } as Sale;
        return this.sales[idx];
    }
    deleteSale(id: number): boolean {
        const idx = this.sales.findIndex(x => x.id === id);
        if (idx === -1) return false;
        this.sales.splice(idx, 1);
        return true;
    }
}

const useSqlite = process.env.USE_SQLITE === '1';
const sqliteInMemory = process.env.SQLITE_IN_MEMORY === '1';

let db: any;
if (useSqlite) {
    db = createSqliteService(sqliteInMemory);
} else {
    db = new InMemoryService();
}

let repos: any = {};
if (useSqlite) {
    try {
        const d = getDaosFromService(db as any);
        repos = {
            product: d.productDao,
            order: d.orderDao,
            sale: d.saleDao,
        };
    } catch (e) {
        repos = {};
    }
} else {
    repos = {
        product: {
            getAll: () => db.getProducts(),
            getById: (id: number) => db.getProducts().find((p: any) => p.id === id) ?? null,
            create: (p: any) => db.createProduct(p),
            update: (id: number, p: any) => db.updateProduct(id, p),
            delete: (id: number) => db.deleteProduct(id),
        },
        order: {
            getAll: () => db.getOrders(),
            getById: (id: number) => db.getOrders().find((o: any) => o.id === id) ?? null,
            create: (o: any) => db.createOrder(o),
            update: (id: number, o: any) => db.updateOrder(id, o),
            delete: (id: number) => db.deleteOrder(id),
        },
        sale: {
            getAll: () => db.getSales(),
            getById: (id: number) => db.getSales().find((s: any) => s.id === id) ?? null,
            create: (s: any) => db.createSale(s),
            update: (id: number, s: any) => db.updateSale(id, s),
            delete: (id: number) => db.deleteSale(id),
        },
    };
}

export { db, repos };

export default db;
