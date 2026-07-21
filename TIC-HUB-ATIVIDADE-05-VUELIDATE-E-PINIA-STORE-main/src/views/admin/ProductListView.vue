<template>
  <div>
    <h2 class="text-3xl font-bold mb-2 text-slate-800 dark:text-white">Catálogo de Produtos</h2>
    <p class="text-slate-500 mb-6">Gerencie o estoque e os preços da loja.</p>

    <Card class="shadow-sm rounded-xl">
      <template #content>
        <div v-if="isLoading" class="flex justify-center items-center py-10">
          <ProgressSpinner />
        </div>

        <DataTable v-else :value="products" paginator :rows="5" tableStyle="min-width: 50rem">
          <Column field="id" header="Código" sortable></Column>
          <Column field="name" header="Nome do Produto" sortable></Column>
          <Column field="category.title" header="Categoria" sortable></Column>
          <Column header="Preço">
            <template #body="slotProps">
              <span class="font-bold text-green-600">R$ {{ slotProps.data.price.toFixed(2) }}</span>
            </template>
          </Column>
          <Column header="Ações">
            <template #body>
              <div class="flex gap-2">
                <Button icon="pi pi-pencil" severity="info" text rounded aria-label="Editar" />
                <Button icon="pi pi-trash" severity="danger" text rounded aria-label="Excluir" />
              </div>
            </template>
          </Column>
        </DataTable>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Product } from '../../model/product.model'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Card from 'primevue/card'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'
import { ProductService } from '../../services/api.service'

export default defineComponent({
  name: 'ProductListView',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { DataTable, Column, Card, Button, ProgressSpinner },
  data() {
    return {
      products: [] as Product[],
      isLoading: true, // Variável de controle
    }
  },
  async mounted() {
    this.isLoading = true

    // Simula tempo de rede
    setTimeout(async () => {
      this.products = await ProductService.getProducts()
      this.isLoading = false
    }, 800)
  },
})
</script>
