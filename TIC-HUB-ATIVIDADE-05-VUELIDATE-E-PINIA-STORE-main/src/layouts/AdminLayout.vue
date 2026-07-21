<template>
  <div class="flex h-screen bg-slate-100 dark:bg-slate-900">
    <aside class="w-64 bg-slate-800 text-white flex flex-col shadow-xl shrink-0">
      <div class="p-6 text-xl font-bold border-b border-slate-700">Painel Admin</div>
      <Menu :model="adminMenu" class="w-full bg-transparent text-white border-none mt-4">
        <template #item="{ item, props }">
          <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a
              :href="href"
              v-bind="props.action"
              @click="navigate"
              class="text-white hover:bg-slate-700"
            >
              <span :class="item.icon" />
              <span class="ml-2">{{ item.label }}</span>
            </a>
          </router-link>
          <a v-else :href="item.url" v-bind="props.action" class="text-white hover:bg-slate-700">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
          </a>
        </template>
      </Menu>
    </aside>

    <main class="flex-1 flex flex-col overflow-y-auto">
      <div class="bg-white dark:bg-slate-800 px-8 py-4 shadow-sm">
        <Breadcrumb
          :home="home"
          :model="dynamicBreadcrumb"
          class="border-none bg-transparent p-0"
        />
      </div>

      <div class="p-8">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Menu from 'primevue/menu'
import Breadcrumb from 'primevue/breadcrumb'

export default defineComponent({
  name: 'AdminLayout',
  // eslint-disable-next-line vue/no-reserved-component-names
  components: { Menu, Breadcrumb },
  data() {
    return {
      home: { icon: 'pi pi-home', route: '/' },
      adminMenu: [
        { label: 'Início', icon: 'pi pi-chart-bar', route: '/admin' },
        { label: 'Gerenciar Produtos', icon: 'pi pi-box', route: '/admin/produtos' },
        { label: 'Relatórios de Vendas', icon: 'pi pi-chart-line', route: '/admin/relatorios' },
        { label: 'Voltar à Loja', icon: 'pi pi-arrow-left', route: '/' },
      ],
    }
  },
  computed: {
    dynamicBreadcrumb() {
      const routeName = this.$route.name

      if (routeName === 'AdminProducts') {
        return [{ label: 'Admin', route: '/admin' }, { label: 'Produtos' }]
      } else if (routeName === 'AdminReports') {
        return [{ label: 'Admin', route: '/admin' }, { label: 'Relatórios' }]
      }
      return [{ label: 'Admin' }, { label: 'Dashboard' }]
    },
  },
})
</script>
