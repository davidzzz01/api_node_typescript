import { Router } from 'express';
import { validate } from './middlewares/validate';
import { ProductSchema, OrderSchema, SaleSchema } from './types/schemas';

import db from './services/sqliteService';

import ProductDao from './dao/productDao';
import OrderDao from './dao/orderDao';
import SaleDao from './dao/saleDao';

import { ProductUseCase } from './usecases/productUseCase';
import { OrderUseCase } from './usecases/orderUseCase';
import { SaleUseCase } from './usecases/saleUseCase';

import { ProductController } from './controllers/productController';
import { OrderController } from './controllers/orderController';
import { SaleController } from './controllers/saleController';

const router = Router();

const productDao = new ProductDao(db);
const productUseCase = new ProductUseCase(productDao);
const productController = new ProductController(productUseCase);

const orderDao = new OrderDao(db);
const orderUseCase = new OrderUseCase(orderDao);
const orderController = new OrderController(orderUseCase);

const saleDao = new SaleDao(db);
const saleUseCase = new SaleUseCase(saleDao);
const saleController = new SaleController(saleUseCase);

router.get('/products', productController.index);
router.get('/products/:id', productController.show);
router.post('/products', validate(ProductSchema), productController.store);
router.put('/products/:id', validate(ProductSchema.partial()), productController.update);
router.delete('/products/:id', productController.destroy);

router.get('/orders', orderController.index);
router.get('/orders/:id', orderController.show);
router.post('/orders', validate(OrderSchema), orderController.store);
router.put('/orders/:id', validate(OrderSchema.partial()), orderController.update);
router.delete('/orders/:id', orderController.destroy);

router.get('/sales', saleController.index);
router.get('/sales/:id', saleController.show);
router.post('/sales', validate(SaleSchema), saleController.store);
router.put('/sales/:id', validate(SaleSchema.partial()), saleController.update);
router.delete('/sales/:id', saleController.destroy);

export default router;
