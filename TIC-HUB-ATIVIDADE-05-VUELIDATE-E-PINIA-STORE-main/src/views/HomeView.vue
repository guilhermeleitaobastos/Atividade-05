<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/product.store'
import ProductCard from '../components/ProductCard.vue'
import Banner from '../components/Banner.vue'
import ProgressSpinner from 'primevue/progressspinner'

const router = useRouter()
const productStore = useProductStore()

onMounted(() => {
  if (productStore.products.length === 0) {
    productStore.loadData()
  }
})

// Pega os 4 primeiros produtos para destaque
const featuredProducts = () => productStore.products.slice(0, 4)
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-16">
    <!-- reaproveitamento do componente visual promocional -->
    <section>
      <Banner />
    </section>

    <!-- grid rápida testando roteamento por param de categoria -->
    <section v-if="!productStore.isLoading">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Navegue por Categoria</h2>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div 
          v-for="cat in productStore.categories" :key="cat.id"
          class="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm hover:shadow-md cursor-pointer border border-gray-100 dark:border-gray-700 transition-all hover:-translate-y-1 hover:border-orange-500"
          @click="productStore.selectedCategory=cat; router.push('/produtos')"
        >
          <div class="w-12 h-12 mx-auto bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center mb-3">
            <i class="pi pi-box text-xl"></i>
          </div>
          <span class="font-semibold text-gray-800 dark:text-gray-200">{{ cat.title }}</span>
        </div>
      </div>
    </section>

    <!-- injetando store pros itens de 'destaque' baseados num slice simples -->
    <section>
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-3xl font-extrabold text-gray-900 dark:text-white">Destaques da Semana</h2>
        <a href="#" @click.prevent="router.push('/produtos')" class="text-orange-600 dark:text-orange-400 font-semibold hover:underline flex items-center gap-1">
          Ver todos <i class="pi pi-arrow-right text-sm"></i>
        </a>
      </div>

      <div v-if="productStore.isLoading" class="flex justify-center items-center py-20">
        <ProgressSpinner strokeWidth="4" />
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="product in featuredProducts()" :key="product.id">
          <ProductCard :product="product" />
        </div>
      </div>
    </section>
  </div>
</template>
