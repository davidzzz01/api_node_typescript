import Database from 'better-sqlite3';
import type { Product } from '../models/product';
import type { Order } from '../models/order';
import type { Sale } from '../models/sale';
import ProductDao from '../dao/productDao';
import OrderDao from '../dao/orderDao';
import SaleDao from '../dao/saleDao';

export class SqliteService {
    private db: any;
    private productDao: ProductDao;
    private orderDao: OrderDao;
    private saleDao: SaleDao;

    constructor(inMemory = true, filename = 'data.db') {
        this.db = new Database(inMemory ? ':memory:' : filename);
        if (process.env.MIGRATE_ON_START === '1') {
            this.initSchema();
        }
        this.productDao = new ProductDao(this.db);
        this.orderDao = new OrderDao(this.db);
        this.saleDao = new SaleDao(this.db);
    }

    initSchema() {
        this.db.exec(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                sku TEXT
            );

            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY,
                productIds TEXT,
                total REAL,
                createdAt TEXT,
                status TEXT
            );

            CREATE TABLE IF NOT EXISTS sales (
                id INTEGER PRIMARY KEY,
                orderId INTEGER,
                productId INTEGER,
                quantity INTEGER,
                total REAL,
                soldAt TEXT
            );
        `);
    }

    getProducts(): Product[] { return this.productDao.getAll(); }
    createProduct(p: Partial<Product>): Product { return this.productDao.create(p); }
    updateProduct(id: number, p: Partial<Product>): Product | null { return this.productDao.update(id, p); }
    deleteProduct(id: number): boolean { return this.productDao.delete(id); }

    getOrders(): Order[] { return this.orderDao.getAll(); }
    createOrder(o: Partial<Order>): Order { return this.orderDao.create(o); }
    updateOrder(id: number, o: Partial<Order>): Order | null { return this.orderDao.update(id, o); }
    deleteOrder(id: number): boolean { return this.orderDao.delete(id); }

    getSales(): Sale[] { return this.saleDao.getAll(); }
    createSale(s: Partial<Sale>): Sale { return this.saleDao.create(s); }
    updateSale(id: number, s: Partial<Sale>): Sale | null { return this.saleDao.update(id, s); }
    deleteSale(id: number): boolean { return this.saleDao.delete(id); }
}

export function createSqliteService(inMemory = true) {
    return new SqliteService(inMemory);
}

export function getDaosFromService(svc: SqliteService) {
    return {
        productDao: svc['productDao'] as unknown as ProductDao,
        orderDao: svc['orderDao'] as unknown as OrderDao,
        saleDao: svc['saleDao'] as unknown as SaleDao,
    };
}
