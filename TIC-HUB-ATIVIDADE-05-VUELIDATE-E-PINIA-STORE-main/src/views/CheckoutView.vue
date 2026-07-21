<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart.store'
import { useUserStore } from '../stores/user.store'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()
const toast = useToast()

const submitting = ref(false)

const totalAmount = computed(() => cartStore.finalPrice)

const simulatePurchase = () => {
  if (cartStore.items.length === 0) return

  if (!userStore.isLoggedIn) {
     toast.add({ severity: 'info', summary: 'Atenção', detail: 'Por favor, faça login (botão Entrar no menu) para finalizar.', life: 4000 })
     userStore.login() // forçando auto-login pra agilizar no momento do pitch
  }

  submitting.value = true
  
  setTimeout(() => {
    // gerando um mock de pedido pra salvar direto no histórico do user
    const order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }),
      total: totalAmount.value,
      status: 'PAGO' as const,
      items: cartStore.items.map(item => ({ product: item.product, quantity: item.quantity }))
    }
    
    userStore.addOrder(order)
    cartStore.clearCart()
    submitting.value = false
    
    toast.add({ severity: 'success', summary: 'Pagamento Confirmado!', detail: `Seu pedido #${order.id} foi realizado com sucesso.`, life: 5000 })
    router.push('/pedidos')
  }, 1500)
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
    <div class="text-center mb-10">
      <i class="pi pi-credit-card text-4xl text-orange-600 dark:text-orange-400 mb-4 inline-block"></i>
      <h1 class="text-3xl font-extrabold text-gray-900 dark:text-white">Pagamento Seguro</h1>
      <p class="text-gray-500 mt-2">Complete as informações abaixo para finalizar seu pedido no valor de 
        <strong class="text-gray-900 dark:text-white">R$ {{ totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2}) }}</strong>
      </p>
    </div>

    <!-- Formulário fake pro fluxo do MVP -->
    <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
      
      <div v-if="cartStore.items.length === 0" class="text-center py-8">
        <p class="text-gray-500 mb-6">Você precisa de itens no carrinho para fazer checkout.</p>
        <Button label="Voltar à Vitrine" @click="router.push('/')" />
      </div>

      <div v-else class="space-y-8">
        <!-- dados fixos pra simplificar a demo -->
        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <i class="pi pi-map-marker text-orange-500"></i> Endereço de Entrega
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="flex flex-col gap-2">
              <label class="text-sm text-gray-600 dark:text-gray-400">CEP</label>
              <InputText value="01001-000" disabled class="bg-gray-50 dark:bg-gray-900" />
            </div>
            <div class="flex flex-col gap-2">
              <label class="text-sm text-gray-600 dark:text-gray-400">Rua</label>
              <InputText value="Praça da Sé" disabled class="bg-gray-50 dark:bg-gray-900" />
            </div>
          </div>
          <p class="text-xs text-orange-500 mt-2"><i class="pi pi-info-circle"></i> Dados simulados para o MVP Hackathon.</p>
        </div>

        <hr class="border-gray-200 dark:border-gray-700">

        <!-- simulador de cartão via UI (sem back-end de pagamentos aqui) -->
        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <i class="pi pi-wallet text-green-500"></i> Método de Pagamento
          </h3>
          <div class="flex items-center gap-4 p-4 border border-orange-200 dark:border-orange-900/50 bg-orange-50 dark:bg-orange-900/20 rounded-xl cursor-default">
            <i class="pi pi-credit-card text-2xl text-orange-600 dark:text-orange-400"></i>
            <div>
              <p class="font-bold text-gray-900 dark:text-white">Cartão de Crédito Fake</p>
              <p class="text-sm text-gray-500">Terminado em 4321</p>
            </div>
            <i class="pi pi-check-circle text-green-500 ml-auto text-xl"></i>
          </div>
        </div>

        <div class="pt-6">
          <Button 
            label="Confirmar Pagamento e Gerar Pedido" 
            icon="pi pi-check" 
            class="w-full text-lg py-4 rounded-xl shadow-md hover:shadow-xl transition-shadow" 
            :loading="submitting"
            @click="simulatePurchase" 
          />
        </div>
      </div>
    </div>
  </div>
</template>
