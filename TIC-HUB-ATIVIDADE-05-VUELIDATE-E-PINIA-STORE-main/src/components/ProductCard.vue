<script setup lang="ts">
import { computed, type PropType } from 'vue'
import { Product } from '../model/product.model'
import Card from 'primevue/card'
import Button from 'primevue/button'
import { useUserStore } from '../stores/user.store'
import { useCartStore } from '../stores/cart.store'
import { useToast } from 'primevue/usetoast'
import { useRouter } from 'vue-router'

const props = defineProps({
  product: {
    type: Object as PropType<Product>,
    required: true,
  },
})

const userStore = useUserStore()
const cartStore = useCartStore()
const toast = useToast()
const router = useRouter()

const isFavorited = computed(() => userStore.isFavorite(props.product.id))

const onAddClick = () => {
  cartStore.addItem(props.product)
  toast.add({
    severity: 'success',
    summary: 'Sucesso',
    detail: `${props.product.name} adicionado ao carrinho!`,
    life: 3000,
  })
}

const onDetailsClick = () => {
  router.push(`/produto/${props.product.id}`)
}

const toggleFavorite = () => {
  if (!userStore.isLoggedIn) {
    toast.add({
      severity: 'warn',
      summary: 'Atenção',
      detail: `Faça login para favoritar produtos.`,
      life: 3000,
    })
    return
  }
  userStore.toggleFavorite(props.product)
}
</script>

<template>
  <Card class="shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden flex flex-col h-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 relative group">
    
    <!-- chamando a store de user para controle de favoritos -->
    <div class="absolute top-3 right-3 z-10 transition-opacity duration-300">
      <Button 
        :icon="isFavorited ? 'pi pi-heart-fill text-red-500' : 'pi pi-heart'" 
        rounded text 
        class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform" 
        @click="toggleFavorite" 
      />
    </div>

    <template #header>
      <div class="h-56 overflow-hidden bg-gray-50 dark:bg-gray-900 relative cursor-pointer" @click="onDetailsClick">
        <img :src="product.imageUrl" :alt="product.name" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
    </template>

    <template #title>
      <div 
        class="text-lg font-bold text-gray-800 dark:text-gray-100 line-clamp-2 cursor-pointer hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
        @click="onDetailsClick"
      >
        {{ product.name }}
      </div>
    </template>

    <template #subtitle>
      <span class="inline-block mt-1 px-3 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-full dark:bg-orange-900/30 dark:text-orange-300 border border-orange-100 dark:border-orange-800">
        {{ product.category.title }}
      </span>
    </template>

    <template #content>
      <div class="mt-4 flex items-baseline gap-2">
        <span class="text-3xl font-black text-gray-900 dark:text-white">
          R$ {{ product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
        </span>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-3 mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
        <Button 
          label="Adicionar" 
          icon="pi pi-cart-plus" 
          class="flex-1 rounded-xl font-bold p-button-sm shadow-sm hover:-translate-y-1 transition-transform" 
          @click="onAddClick" 
        />
      </div>
    </template>
  </Card>
</template>
