export interface OrderItem {
    id?: number;
    productId: number;
    quantity: number;
    unitPrice: number;
}

export interface Order {
    id: number;
    items: OrderItem[];
    total: number;
    createdAt: string;
    status?: 'pending' | 'paid' | 'shipped' | 'cancelled';
    [key: string]: unknown;
}

/**
 * 
 * 
 * Maps a raw object to an Order interface.
 * @param raw The raw object to map.
 * @param index The index of the object in the array, used to generate a default ID if missing.
 * @returns An Order object.
 */
export function mapRawToOrder(raw: Record<string, unknown>, index: number): Order {
    return {
        id: (raw.id as number) ?? index + 1,
        items: (raw.items as OrderItem[]) ?? [],
        total: Number(raw.total ?? 0),
        createdAt: String(raw.createdAt ?? new Date().toISOString()),
        status: raw.status as Order['status'],
        ...raw,
    } as Order;
}
