<script setup lang="ts">
import { useUserStore } from '../stores/user.store'
import ProductCard from '../components/ProductCard.vue'
import Button from 'primevue/button'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
    
    <div class="mb-8">
      <h1 class="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
        <i class="pi pi-heart-fill text-red-500"></i> Meus Favoritos
      </h1>
      <p class="mt-2 text-gray-500 dark:text-gray-400">
        Produtos que você amou e salvou para comprar depois.
      </p>
    </div>

    <div v-if="!userStore.isLoggedIn" class="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
      <i class="pi pi-lock text-6xl text-gray-300 dark:text-gray-600 mb-4"></i>
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Faça login para ver seus favoritos</h2>
      <Button label="Entrar" @click="userStore.login" />
    </div>

    <div v-else-if="userStore.favorites.length === 0" class="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
      <i class="pi pi-heart text-6xl text-gray-300 dark:text-gray-600 mb-4"></i>
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Nenhum favorito ainda</h2>
      <p class="text-gray-500 mb-8">Navegue pelos produtos e clique no coração para salvá-los aqui.</p>
      <Button label="Explorar Produtos" @click="router.push('/produtos')" />
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="product in userStore.favorites" :key="product.id">
        <ProductCard :product="product" />
      </div>
    </div>

  </div>
</template>
