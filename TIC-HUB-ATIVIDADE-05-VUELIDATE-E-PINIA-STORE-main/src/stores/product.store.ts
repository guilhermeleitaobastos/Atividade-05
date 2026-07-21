import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Product } from '../model/product.model'
import type { Category } from '../model/category.model'
import { mockCategories, mockProducts } from '../mock/data'

export const useProductStore = defineStore('productStore', () => {
  const products = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const isLoading = ref(false)

  const searchQuery = ref('')
  const selectedCategory = ref<Category | null>(null)

  function loadData() {
    isLoading.value = true
    setTimeout(() => {
      categories.value = mockCategories
      products.value = mockProducts
      isLoading.value = false
    }, 500)
  }

  const filteredProducts = computed(() => {
    let result = products.value

    if (selectedCategory.value) {
      result = result.filter(p => p.category.id === selectedCategory.value?.id)
    }

    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(p => p.name.toLowerCase().includes(q))
    }

    return result
  })

  function getProductById(id: number | string): Product | undefined {
    return products.value.find(p => String(p.id) === String(id))
  }

  return {
    products,
    categories,
    isLoading,
    searchQuery,
    selectedCategory,
    filteredProducts,
    loadData,
    getProductById
  }
})
