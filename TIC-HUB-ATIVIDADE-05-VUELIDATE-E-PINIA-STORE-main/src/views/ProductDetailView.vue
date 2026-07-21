<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/product.store'
import { useCartStore } from '../stores/cart.store'
import { useUserStore } from '../stores/user.store'
import { Product } from '../model/product.model'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import ProgressSpinner from 'primevue/progressspinner'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const userStore = useUserStore()
const toast = useToast()

const product = ref<Product | null>(null)
const quantity = ref(1)

const isFavorited = computed(() => {
  if (!product.value) return false
  return userStore.isFavorite(product.value.id)
})

const toggleFavorite = () => {
  if (!product.value) return
  if (!userStore.isLoggedIn) {
    toast.add({ severity: 'warn', summary: 'Atenção', detail: 'Faça login para favoritar produtos.', life: 3000 })
    return
  }
  userStore.toggleFavorite(product.value)
}

const loadProduct = (id: string) => {
  // Reseta o scroll e a quantidade ao carregar um novo produto
  window.scrollTo({ top: 0, behavior: 'smooth' })
  quantity.value = 1
  product.value = null // aciona o estado de carregamento

  if (productStore.products.length === 0) {
    productStore.loadData()
    // Aguarda os dados mock carregarem
    setTimeout(() => {
      product.value = productStore.getProductById(id) || null
      if (!product.value) router.push('/produtos')
    }, 600)
  } else {
    product.value = productStore.getProductById(id) || null
    if (!product.value) router.push('/produtos')
  }
}

onMounted(() => {
  loadProduct(route.params.id as string)
})

// Garante que clicar em um produto relacionado atualiza a view corretamente
watch(() => route.params.id, (newId) => {
  if (newId && route.name === 'ProductDetail') {
    loadProduct(newId as string)
  }
})

// Pega produtos da mesma categoria, excluindo o atual (limitado a 4)
const relatedProducts = computed(() => {
  if (!product.value) return []
  return productStore.products
    .filter(p => p.category.id === product.value?.category.id && String(p.id) !== String(product.value?.id))
    .slice(0, 4)
})

const addToCart = () => {
  if (product.value) {
    cartStore.addItem(product.value, quantity.value)
    toast.add({ severity: 'success', summary: 'Adicionado', detail: `${quantity.value}x ${product.value.name} no carrinho!`, life: 3000 })
  }
}

const buyNow = () => {
  addToCart()
  router.push('/checkout')
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
    
    <div v-if="!product" class="flex justify-center items-center py-40">
      <ProgressSpinner strokeWidth="4" />
    </div>

    <div v-else>
      <div class="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row mb-16">
        <!-- foto mock responsiva -->
        <div class="md:w-1/2 bg-gray-50 dark:bg-gray-900 p-8 flex items-center justify-center">
          <img :src="product.imageUrl" :alt="product.name" class="w-full max-h-[500px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
        </div>

        <!-- dados estáticos descritivos (substituto pro DB) -->
        <div class="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div class="mb-2 flex items-center gap-3">
            <span class="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded-full dark:bg-orange-900/50 dark:text-orange-300">
              {{ product.category.title }}
            </span>
            <span class="text-green-600 dark:text-green-400 font-semibold text-sm flex items-center gap-1">
              <i class="pi pi-check-circle"></i> Em estoque
            </span>
          </div>

          <div class="flex justify-between items-start gap-4 mb-4">
            <h1 class="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white leading-tight">
              {{ product.name }}
            </h1>
            <Button 
              :icon="isFavorited ? 'pi pi-heart-fill text-red-500 text-xl' : 'pi pi-heart text-xl'" 
              rounded text 
              class="bg-gray-50 dark:bg-gray-800 hover:scale-110 transition-transform flex-shrink-0 w-12 h-12" 
              @click="toggleFavorite" 
            />
          </div>
          
          <p class="text-gray-500 dark:text-gray-400 text-lg mb-8 leading-relaxed">
            Este é um produto de altíssima qualidade. O design e as funcionalidades foram pensados para entregar a melhor experiência para você. Aproveite e garanta o seu hoje mesmo!
          </p>

          <div class="text-5xl font-extrabold text-orange-600 dark:text-orange-400 mb-8">
            R$ {{ product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
          </div>

          <div class="flex flex-col lg:flex-row gap-6 mb-8 items-start lg:items-end">
            <div class="flex-shrink-0">
              <span class="block text-sm text-gray-500 mb-2 font-medium">Quantidade</span>
              <InputNumber 
                v-model="quantity" 
                inputId="minmax-buttons" 
                mode="decimal" 
                showButtons 
                :min="1" 
                :max="99" 
                class="w-32"
                inputClass="w-full text-center font-bold"
              />
            </div>
            <div class="w-full flex-1 flex flex-col sm:flex-row gap-4 mt-2 lg:mt-0">
              <Button label="Adicionar" icon="pi pi-cart-plus" outlined class="flex-1 whitespace-nowrap" size="large" @click="addToCart" />
              <Button label="Comprar Agora" icon="pi pi-bolt" class="flex-1 whitespace-nowrap" size="large" @click="buyNow" />
            </div>
          </div>

          <!-- grid de garantias visuais -->
          <div class="border-t border-gray-200 dark:border-gray-700 pt-6 grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div class="flex items-center gap-2"><i class="pi pi-truck text-lg"></i> Frete Grátis</div>
            <div class="flex items-center gap-2"><i class="pi pi-shield text-lg"></i> 1 Ano de Garantia</div>
            <div class="flex items-center gap-2"><i class="pi pi-refresh text-lg"></i> Devolução Fácil</div>
          </div>
        </div>
      </div>

      <!-- Seção: Quem viu este produto também comprou -->
      <section v-if="relatedProducts.length > 0">
        <div class="flex items-center mb-8 gap-3">
          <i class="pi pi-shopping-bag text-2xl text-orange-600 dark:text-orange-400"></i>
          <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">Quem viu este produto também comprou</h2>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="relProduct in relatedProducts" :key="relProduct.id">
            <ProductCard :product="relProduct" />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
