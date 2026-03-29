export interface Sale {
    id: number;
    orderId: number;
    productId: number;
    quantity: number;
    total: number;
    soldAt: string;
    [key: string]: unknown;
}

export function mapRawToSale(raw: Record<string, unknown>, index: number): Sale {
    return {
        id: (raw.id as number) ?? index + 1,
        orderId: Number(raw.orderId ?? 0),
        productId: Number(raw.productId ?? 0),
        quantity: Number(raw.quantity ?? 1),
        total: Number(raw.total ?? 0),
        soldAt: String(raw.soldAt ?? new Date().toISOString()),
        ...raw,
    } as Sale;
}
