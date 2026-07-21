import type { Product } from './product.model'
import type { CartItem } from './cartItem.model'

export class Cart {
  constructor(public items: CartItem[] = []) {}

  addItem(product: Product, quantity: number = 1): void {
    const exists = this.items.some((item) => item.product.id === product.id)
    if (exists) {
      this.items = this.items.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
      )
    } else {
      this.items.push({ product, quantity })
    }
  }

  // Remover apenas uma unidade
  removeUnit(productId: number | string): void {
    const item = this.items.find((item) => item.product.id === productId)
    if (item && item.quantity > 1) {
      item.quantity -= 1
    } else {
      this.removeItem(productId)
    }
  }

  // Excluir item completamente
  removeItem(productId: number | string): void {
    this.items = this.items.filter((item) => item.product.id !== productId)
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0)
  }

  getFinalPrice(): number {
    return this.items.reduce((total, item) => total + item.product.price * item.quantity, 0)
  }
}
