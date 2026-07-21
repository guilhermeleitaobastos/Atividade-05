import type { Category } from './category.model'

export class Product {
  constructor(
    public id: number | string,
    public name: string,
    public price: number,
    public category: Category,
    public imageUrl?: string,
  ) {}
}
