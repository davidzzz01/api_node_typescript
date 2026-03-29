import router from './router';
import ProductController from './controllers/productController';
import OrderController from './controllers/orderController';
import SaleController from './controllers/saleController';


router.get('/products', ProductController.index as any);
router.get('/products/:id', ProductController.show as any);
router.post('/products', ProductController.store as any);
router.put('/products/:id', ProductController.update as any);
router.delete('/products/:id', ProductController.destroy as any);


router.get('/orders', OrderController.index as any);
router.get('/orders/:id', OrderController.show as any);
router.post('/orders', OrderController.store as any);
router.put('/orders/:id', OrderController.update as any);
router.delete('/orders/:id', OrderController.destroy as any);


router.get('/sales', SaleController.index as any);
router.get('/sales/:id', SaleController.show as any);
router.post('/sales', SaleController.store as any);
router.put('/sales/:id', SaleController.update as any);
router.delete('/sales/:id', SaleController.destroy as any);

export default router;
