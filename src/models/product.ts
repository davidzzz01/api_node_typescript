export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  sku?: string;
  [key: string]: unknown;
}

export function mapRawToProduct(raw: Record<string, unknown>, index: number): Product {
  return {
    id: (raw.id as number) ?? index + 1,
    name: String(raw.name ?? raw.Name ?? ''),
    description: raw.description as string | undefined,
    price: Number(raw.price ?? raw.Price ?? 0),
    sku: raw.sku as string | undefined,
    ...raw,
  } as Product;
}
