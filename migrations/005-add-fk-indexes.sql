CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(orderId);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(productId);
CREATE INDEX IF NOT EXISTS idx_sales_order_id ON sales(orderId);
CREATE INDEX IF NOT EXISTS idx_sales_product_id ON sales(productId);
