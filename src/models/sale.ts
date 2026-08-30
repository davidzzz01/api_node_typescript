export interface Sale {
    id: number;
    orderId: number | null;
    productId: number;
    quantity: number;
    total: number;
    soldAt: string;
}

export function calculateSaleTotal(unitPrice: number, quantity: number): number {
    return unitPrice * quantity;
}
