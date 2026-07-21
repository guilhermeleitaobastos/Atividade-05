<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart.store'
import Button from 'primevue/button'

const router = useRouter()
const cartStore = useCartStore()

const items = computed(() => cartStore.items)
const totalItems = computed(() => cartStore.totalItems)
const finalPrice = computed(() => cartStore.finalPrice)

const increaseUnit = (id: number | string) => {
  const item = items.value.find(i => i.product.id === id)
  if (item) cartStore.addItem(item.product, 1)
}

const decreaseUnit = (id: number | string) => {
  cartStore.removeUnit(id)
}

const removeItem = (id: number | string) => {
  cartStore.removeItem(id)
}

const goToCheckout = () => {
  router.push('/checkout')
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
    
    <div class="flex items-center gap-3 mb-8">
      <i class="pi pi-shopping-cart text-3xl text-gray-800 dark:text-gray-200"></i>
      <h1 class="text-3xl font-extrabold text-gray-900 dark:text-white">Seu Carrinho</h1>
    </div>

    <div v-if="items.length === 0" class="text-center py-32 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
      <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-7359557-6024626.png" alt="Carrinho Vazio" class="w-64 h-64 mx-auto opacity-70 dark:opacity-50 mb-6 drop-shadow" />
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Seu carrinho está vazio</h2>
      <p class="text-gray-500 mb-8 max-w-sm mx-auto">Adicione produtos ao carrinho para prosseguir com a compra e aproveitar nossas ofertas.</p>
      <Button label="Ver Produtos" icon="pi pi-box" size="large" rounded @click="router.push('/produtos')" />
    </div>

    <div v-else class="flex flex-col lg:flex-row gap-8">
      
      <!-- renderizando os itens reativos da store -->
      <div class="flex-1 space-y-4">
        <div 
          v-for="item in items" :key="item.product.id"
          class="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-4 items-center sm:items-stretch transition-transform hover:-translate-y-1 hover:shadow-md"
        >
          <div class="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden flex-shrink-0 p-2 cursor-pointer" @click="router.push(`/produto/${item.product.id}`)">
            <img :src="item.product.imageUrl" :alt="item.product.name" class="w-full h-full object-cover rounded-lg" />
          </div>
          
          <div class="flex-1 flex flex-col justify-between py-1 w-full text-center sm:text-left">
            <div>
              <h3 
                class="text-lg font-bold text-gray-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 cursor-pointer"
                @click="router.push(`/produto/${item.product.id}`)"
              >
                {{ item.product.name }}
              </h3>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ item.product.category.title }}</p>
            </div>
            
            <div class="flex items-center justify-between mt-4">
              <div class="flex items-center gap-3 bg-gray-100 dark:bg-gray-900 rounded-full px-2 py-1 mx-auto sm:mx-0">
                <button @click="decreaseUnit(item.product.id)" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors">
                  <i class="pi pi-minus text-xs"></i>
                </button>
                <span class="font-semibold w-4 text-center">{{ item.quantity }}</span>
                <button @click="increaseUnit(item.product.id)" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors">
                  <i class="pi pi-plus text-xs"></i>
                </button>
              </div>
              <Button icon="pi pi-trash" text severity="danger" rounded @click="removeItem(item.product.id)" v-tooltip="'Remover'" />
            </div>
          </div>
          
          <div class="flex flex-col justify-between items-center sm:items-end w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-1 border-t sm:border-t-0 border-gray-100 dark:border-gray-700">
            <span class="text-xl font-bold text-gray-900 dark:text-white">
              R$ {{ (item.product.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
            </span>
            <span class="text-xs text-gray-500 line-through mt-1">
              R$ {{ (item.product.price * item.quantity * 1.1).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
            </span>
          </div>
        </div>
      </div>

      <!-- cálculos de totais dinâmicos vinculados à store -->
      <div class="w-full lg:w-96 flex-shrink-0">
        <div class="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8 sticky top-24 border border-gray-200 dark:border-gray-700 shadow-lg">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">Sumário do Pedido</h2>
          
          <div class="space-y-4 mb-6">
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal ({{ totalItems }} itens)</span>
              <span class="font-medium text-gray-900 dark:text-gray-200">R$ {{ finalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</span>
            </div>
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Desconto especial</span>
              <span class="font-medium text-green-600 dark:text-green-400">- R$ 0,00</span>
            </div>
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Frete</span>
              <span class="font-medium text-orange-600 dark:text-orange-400">Grátis</span>
            </div>
          </div>

          <div class="border-t border-gray-200 dark:border-gray-700 pt-6 mb-8 flex justify-between items-end">
            <span class="text-lg font-bold text-gray-900 dark:text-white">Total</span>
            <span class="text-3xl font-black text-gray-900 dark:text-white text-right">
              <span class="text-xl mr-1 font-bold">R$</span>{{ finalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
            </span>
          </div>

          <Button 
            label="Finalizar Compra" 
            icon="pi pi-check" 
            class="w-full text-lg py-3 rounded-xl shadow-md hover:shadow-xl transition-shadow" 
            @click="goToCheckout" 
          />
          
          <div class="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
            <i class="pi pi-lock text-gray-400"></i>
            Pagamento 100% seguro
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
