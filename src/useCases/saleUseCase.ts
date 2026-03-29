import type { Sale } from '../models/sale';

export type SaleRepo = {
  getAll(): Sale[];
  getById(id: number): Sale | null;
  create(s: Partial<Sale>): Sale;
  update(id: number, s: Partial<Sale>): Sale | null;
  delete(id: number): boolean;
};

export function list(repo: SaleRepo): Sale[] {
  return repo.getAll();
}

export function getById(repo: SaleRepo, id: number): Sale | null {
  return repo.getById(id);
}

export function create(repo: SaleRepo, payload: Partial<Sale>): Sale {
  return repo.create(payload);
}

export function update(repo: SaleRepo, id: number, payload: Partial<Sale>): Sale | null {
  return repo.update(id, payload);
}

export function remove(repo: SaleRepo, id: number): boolean {
  return repo.delete(id);
}
