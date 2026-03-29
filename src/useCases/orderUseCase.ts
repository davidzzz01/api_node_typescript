import type { Order } from '../models/order';

export type OrderRepo = {
  getAll(): Order[];
  getById(id: number): Order | null;
  create(o: Partial<Order>): Order;
  update(id: number, o: Partial<Order>): Order | null;
  delete(id: number): boolean;
};

export function list(repo: OrderRepo): Order[] 
{
  return repo.getAll();
}

export function getById(repo: OrderRepo, id: number): Order | null 
{
  return repo.getById(id);
}

export function create(repo: OrderRepo, payload: Partial<Order>): Order 
{
  return repo.create(payload);
}


export function update(repo: OrderRepo, id: number, payload: Partial<Order>): Order | null 
{
  return repo.update(id, payload);
}

export function remove(repo: OrderRepo, id: number): boolean {
  return repo.delete(id);
}
