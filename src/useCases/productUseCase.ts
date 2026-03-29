import type { Product } from '../models/product';

export type ProductRepo = {
  getAll(): Product[];
  getById(id: number): Product | null;
  create(p: Partial<Product>): Product;
  update(id: number, p: Partial<Product>): Product | null;
  delete(id: number): boolean;
};

export function list(repo: ProductRepo): Product[] {
  return repo.getAll();
}

export function getById(repo: ProductRepo, id: number): Product | null {
  return repo.getById(id);
}

export function create(repo: ProductRepo, payload: Partial<Product>): Product {
  return repo.create(payload);
}

export function update(repo: ProductRepo, id: number, payload: Partial<Product>): Product | null {
  return repo.update(id, payload);
}

export function remove(repo: ProductRepo, id: number): boolean {
  return repo.delete(id);
}
