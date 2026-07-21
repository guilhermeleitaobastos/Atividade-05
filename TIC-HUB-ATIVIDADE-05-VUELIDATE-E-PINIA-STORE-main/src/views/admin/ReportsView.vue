<template>
  <div>
    <h2 class="text-3xl font-bold mb-2 text-slate-800 dark:text-white">Relatórios de Vendas</h2>
    <p class="text-slate-500 mb-6">Acompanhe o faturamento e desempenho da loja.</p>

    <Card class="shadow-sm rounded-xl">
      <template #content>
        <div
          class="h-64 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg"
        >
          <p class="text-slate-400">Área reservada para o gráfico de vendas (Ex: Chart.js)</p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'

export default defineComponent({
  name: 'ReportsView',
  components: { Card },
})
</script>
