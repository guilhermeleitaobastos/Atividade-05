<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '../stores/product.store'
import ProductCard from '../components/ProductCard.vue'
import ProgressSpinner from 'primevue/progressspinner'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'

const productStore = useProductStore()

onMounted(() => {
  if (productStore.products.length === 0) {
    productStore.loadData()
  }
})

const clearFilters = () => {
  productStore.searchQuery = ''
  productStore.selectedCategory = null
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
    
    <!-- título responsivo da loja -->
    <div class="mb-8">
      <h1 class="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Todos os Produtos</h1>
      <p class="mt-2 text-lg text-gray-500 dark:text-gray-400">
        Encontre o que você precisa com os melhores preços.
      </p>
    </div>

    <!-- barra de filtro local usando Pinia -->
    <div class="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-4 flex-wrap items-center justify-end mb-8">
      
      <!-- dropdown de categorias dinamicas -->
      <div class="w-full md:w-64 flex gap-2">
        <Dropdown 
          v-model="productStore.selectedCategory" 
          :options="productStore.categories" 
          optionLabel="title" 
          placeholder="Filtrar por Categoria" 
          class="w-full" 
        />
        <Button 
          v-if="productStore.searchQuery || productStore.selectedCategory"
          icon="pi pi-times" 
          severity="secondary" 
          rounded 
          text
          @click="clearFilters"
          v-tooltip="'Limpar Filtros'"
        />
      </div>
    </div>

    <!-- spinner de timeout fake -->
    <div v-if="productStore.isLoading" class="flex justify-center py-20">
      <ProgressSpinner strokeWidth="4" />
    </div>

    <!-- handler de array de search vazio -->
    <div v-else-if="productStore.filteredProducts.length === 0" class="text-center py-20">
      <i class="pi pi-inbox text-6xl text-gray-300 dark:text-gray-600 mb-4"></i>
      <h3 class="text-xl font-medium text-gray-900 dark:text-white">Nenhum produto encontrado</h3>
      <p class="text-gray-500 mt-2">Tente buscar por termos diferentes ou remover os filtros aplicados.</p>
      <Button label="Limpar Filtros" class="mt-6" outlined @click="clearFilters" />
    </div>

    <!-- listagem fluida usando grid css -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="product in productStore.filteredProducts" :key="product.id">
        <ProductCard :product="product" />
      </div>
    </div>

  </div>
</template>
