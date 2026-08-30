import { Router } from 'express';
import type Database from 'better-sqlite3';

import { validate } from './middlewares/validate';
import {
    ProductSchema, ProductUpdateSchema,
    OrderSchema, OrderUpdateSchema,
    SaleSchema, SaleUpdateSchema,
} from './schemas';

import ProductDao from './dao/productDao';
import OrderDao from './dao/orderDao';
import SaleDao from './dao/saleDao';

import { ProductUseCase } from './usecases/productUseCase';
import { OrderUseCase } from './usecases/orderUseCase';
import { SaleUseCase } from './usecases/saleUseCase';

import { ProductController } from './controllers/productController';
import { OrderController } from './controllers/orderController';
import { SaleController } from './controllers/saleController';

export function createRoutes(db: Database.Database): Router {
    const router = Router();

    const productDao = new ProductDao(db);
    const orderDao = new OrderDao(db);
    const saleDao = new SaleDao(db);

    const productController = new ProductController(new ProductUseCase(productDao));
    const orderController = new OrderController(new OrderUseCase(orderDao, productDao));
    const saleController = new SaleController(new SaleUseCase(saleDao, productDao));

    router.get('/products', productController.index);
    router.get('/products/:id', productController.show);
    router.post('/products', validate(ProductSchema), productController.store);
    router.put('/products/:id', validate(ProductUpdateSchema), productController.update);
    router.delete('/products/:id', productController.destroy);

    router.get('/orders', orderController.index);
    router.get('/orders/:id', orderController.show);
    router.post('/orders', validate(OrderSchema), orderController.store);
    router.put('/orders/:id', validate(OrderUpdateSchema), orderController.update);
    router.post('/orders/:id/pay', orderController.pay);
    router.delete('/orders/:id', orderController.destroy);

    router.get('/sales', saleController.index);
    router.get('/sales/:id', saleController.show);
    router.post('/sales', validate(SaleSchema), saleController.store);
    router.put('/sales/:id', validate(SaleUpdateSchema), saleController.update);
    router.delete('/sales/:id', saleController.destroy);

    return router;
}
