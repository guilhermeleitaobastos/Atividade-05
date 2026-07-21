<script setup lang="ts">
import { useUserStore } from '../stores/user.store'
import Button from 'primevue/button'
import Tag from 'primevue/tag'

const userStore = useUserStore()

const getSeverity = (status: string) => {
  switch (status) {
    case 'PENDENTE': return 'warning'
    case 'PAGO': return 'success'
    case 'ENVIADO': return 'info'
    case 'ENTREGUE': return 'success'
    default: return 'secondary'
  }
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
    
    <div class="mb-8">
      <h1 class="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
        <i class="pi pi-list text-orange-600 dark:text-orange-400"></i> Meus Pedidos
      </h1>
      <p class="mt-2 text-gray-500 dark:text-gray-400">
        Acompanhe o status das suas compras recentes.
      </p>
    </div>

    <div v-if="!userStore.isLoggedIn" class="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
      <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Faça login para ver seus pedidos</h2>
      <Button label="Entrar Agora" @click="userStore.login" />
    </div>

    <div v-else-if="userStore.orders.length === 0" class="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
      <i class="pi pi-receipt text-6xl text-gray-300 dark:text-gray-600 mb-4"></i>
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Você ainda não fez nenhum pedido</h2>
      <p class="text-gray-500 mb-8">Que tal explorar nossos produtos e fazer sua primeira compra?</p>
      <Button label="Ir para a Loja" @click="$router.push('/produtos')" />
    </div>

    <div v-else class="space-y-6">
      <div 
        v-for="order in userStore.orders" :key="order.id"
        class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
      >
        <div class="bg-gray-50 dark:bg-gray-900/50 p-6 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p class="text-sm text-gray-500 dark:text-gray-400">Pedido <span class="font-mono text-gray-900 dark:text-white">#{{ order.id }}</span></p>
            <p class="text-sm font-semibold text-gray-900 dark:text-white mt-1">{{ order.date }}</p>
          </div>
          <div class="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <div class="text-right">
              <p class="text-sm text-gray-500 dark:text-gray-400">Total Pago</p>
              <p class="text-lg font-bold text-gray-900 dark:text-white">R$ {{ order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</p>
            </div>
            <Tag :value="order.status" :severity="getSeverity(order.status)" class="text-sm" />
          </div>
        </div>
        
        <div class="p-6">
          <div class="flex flex-col gap-4">
            <div 
              v-for="(item, idx) in order.items" :key="idx"
              class="flex items-center gap-4 py-2 border-b border-gray-50 dark:border-gray-800 last:border-0"
            >
              <div class="w-16 h-16 bg-gray-100 dark:bg-gray-900 rounded-lg flex-shrink-0 p-1">
                <img :src="item.product.imageUrl" :alt="item.product.name" class="w-full h-full object-cover rounded" />
              </div>
              <div class="flex-1">
                <h4 class="font-semibold text-gray-900 dark:text-white">{{ item.product.name }}</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ item.quantity }}x R$ {{ item.product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</p>
              </div>
              <div class="text-right font-medium text-gray-900 dark:text-white">
                R$ {{ (item.product.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
