import { Product } from '../model/product.model'
import type { Category } from '../model/category.model'

export const mockCategories: Category[] = [
  { id: 1, title: 'Eletrônicos' },
  { id: 2, title: 'Moda' },
  { id: 3, title: 'Casa' },
  { id: 4, title: 'Livros' },
  { id: 5, title: 'Games' },
]

export const mockProducts: Product[] = [
  new Product(
    1,
    'Smartphone Premium X',
    4500.0,
    mockCategories[0] as Category,
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    2,
    'Notebook Pro 15',
    8200.0,
    mockCategories[0] as Category,
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    3,
    'Fones de Ouvido NC',
    1200.0,
    mockCategories[0] as Category,
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    4,
    'Camiseta de Algodão Básica',
    89.9,
    mockCategories[1] as Category,
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    5,
    'Tênis de Corrida Ultra',
    499.0,
    mockCategories[1] as Category,
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    6,
    'Sofá Retrátil 3 Lugares',
    2100.0,
    mockCategories[2] as Category,
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    7,
    'Console PlayStation 5',
    4300.0,
    mockCategories[4] as Category,
    'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&auto=format&fit=crop&q=60',
  ),
  new Product(
    8,
    'O Senhor dos Anéis - Volume Único',
    150.0,
    mockCategories[3] as Category,
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop&q=60',
  ),
]
