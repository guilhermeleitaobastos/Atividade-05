import { defineStore } from 'pinia'
import { Cart } from '../model/cart.model'
import { Product } from '../model/product.model'

export const useCartStore = defineStore('cartStore', {
  // concentrando a lógica do carrinho aqui pra reatividade global (Pinia)
  state: () => ({
    cart: new Cart(),
  }),

  // computed nativas da store
  getters: {
    items: (state) => state.cart.items,
    totalItems: (state) => state.cart.getTotalItems(),
    finalPrice: (state) => state.cart.getFinalPrice(),
  },

  // mutações
  actions: {
    addItem(product: Product, quantity: number = 1) {
      this.cart.addItem(product, quantity)
    },
    removeUnit(productId: string | number) {
      this.cart.removeUnit(productId)
    },
    removeItem(productId: string | number) {
      this.cart.removeItem(productId)
    },
    clearCart() {
      this.cart.items = []
    },
  },
})
