import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Product } from '../model/product.model'
import { useAuthStore } from './auth.store'

export interface OrderItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  date: string
  total: number
  status: 'PENDENTE' | 'PAGO' | 'ENVIADO' | 'ENTREGUE'
  items: OrderItem[]
}

export const useUserStore = defineStore('userStore', () => {
  const authStore = useAuthStore()
  const favorites = ref<Product[]>([])
  const orders = ref<Order[]>([])

  const currentUser = computed(() => authStore.user)
  const isLoggedIn = computed(() => authStore.isAuthenticated)

  function toggleFavorite(product: Product) {
    const index = favorites.value.findIndex((p) => p.id === product.id)
    if (index >= 0) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(product)
    }
  }

  function isFavorite(productId: number | string): boolean {
    return favorites.value.some((p) => p.id === productId)
  }

  function addOrder(order: Order) {
    orders.value.unshift(order)
  }

  function clearUserData() {
    favorites.value = []
    orders.value = []
  }

  return {
    currentUser,
    favorites,
    orders,
    isLoggedIn,
    toggleFavorite,
    isFavorite,
    addOrder,
    clearUserData,
  }
})
