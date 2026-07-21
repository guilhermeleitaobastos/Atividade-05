import axios from 'axios'
import { Product } from '../model/product.model'

// Cria uma instância do Axios pré-configurada
const apiClient = axios.create({
  baseURL: '/', // Aponta para a pasta public do Vite
  headers: {
    'Content-Type': 'application/json',
  },
})

export const ProductService = {
  // Simula a busca de todos os produtos (GET /products)
  async getProducts(): Promise<Product[]> {
    try {
      const response = await apiClient.get<Product[]>('products.json')
      return response.data
    } catch (error) {
      console.error('Erro ao buscar produtos:', error)
      return []
    }
  },

  // Simula a busca de um único produto por ID (GET /products/:id)
  async getProductById(id: number): Promise<Product | null> {
    try {
      const products = await this.getProducts()
      const product = products.find((p) => p.id === id)
      return product || null
    } catch (error) {
      console.error(`Erro ao buscar o produto ${id}:`, error)
      return null
    }
  },
}
