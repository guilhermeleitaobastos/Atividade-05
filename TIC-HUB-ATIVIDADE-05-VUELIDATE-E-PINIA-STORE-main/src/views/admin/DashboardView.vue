<template>
  <div class="dashboard-view">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-slate-800 dark:text-white">Resumo do Sistema</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card class="shadow-sm border-l-4 border-orange-500 rounded-xl">
        <template #content>
          <div class="flex justify-between items-center">
            <div>
              <p class="text-sm text-slate-500 font-semibold mb-1">Vendas Hoje</p>
              <p class="text-3xl font-bold text-slate-800 dark:text-white">R$ 4.250,00</p>
            </div>
            <div class="bg-orange-100 p-3 rounded-full text-orange-600">
              <i class="pi pi-dollar text-2xl"></i>
            </div>
          </div>
        </template>
      </Card>

      <Card class="shadow-sm border-l-4 border-green-500 rounded-xl">
        <template #content>
          <div class="flex justify-between items-center">
            <div>
              <p class="text-sm text-slate-500 font-semibold mb-1">Novos Pedidos</p>
              <p class="text-3xl font-bold text-slate-800 dark:text-white">18</p>
            </div>
            <div class="bg-green-100 p-3 rounded-full text-green-600">
              <i class="pi pi-shopping-bag text-2xl"></i>
            </div>
          </div>
        </template>
      </Card>

      <Card class="shadow-sm border-l-4 border-purple-500 rounded-xl">
        <template #content>
          <div class="flex justify-between items-center">
            <div>
              <p class="text-sm text-slate-500 font-semibold mb-1">Produtos Ativos</p>
              <p class="text-3xl font-bold text-slate-800 dark:text-white">124</p>
            </div>
            <div class="bg-purple-100 p-3 rounded-full text-purple-600">
              <i class="pi pi-box text-2xl"></i>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <Card class="shadow-sm rounded-xl">
      <template #title>
        <div class="text-xl">Atividade Recente</div>
      </template>
      <template #content>
        <p class="text-slate-500">
          O sistema está a monitorizar as atividades. Nenhuma anomalia detetada nas últimas 24
          horas.
        </p>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'

export default defineComponent({
  name: 'DashboardView',
  components: { Card },
})
</script>
