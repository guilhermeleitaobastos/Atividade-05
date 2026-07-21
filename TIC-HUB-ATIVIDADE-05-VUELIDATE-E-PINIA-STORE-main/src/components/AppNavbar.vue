<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart.store'
import { useUserStore } from '../stores/user.store'
import { useProductStore } from '../stores/product.store'
import { useAuthStore } from '../stores/auth.store'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import Badge from 'primevue/badge'
import Menu from 'primevue/menu'
import Tooltip from 'primevue/tooltip'

const vTooltip = Tooltip

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()
const productStore = useProductStore()
const authStore = useAuthStore()

const menu = ref()
const savedTheme = localStorage.getItem('theme')
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
const isDark = ref(savedTheme === 'dark' || (!savedTheme && prefersDark))

const totalItems = computed(() => cartStore.totalItems)

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  const htmlElement = document.documentElement
  if (isDark.value) {
    htmlElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    htmlElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

const userMenuItems = ref([
  { label: 'Meu Perfil', icon: 'pi pi-user', command: () => router.push('/perfil') },
  { label: 'Meus Pedidos', icon: 'pi pi-list', command: () => router.push('/pedidos') },
  { 
    label: 'Sair', 
    icon: 'pi pi-sign-out', 
    command: () => { 
      authStore.logout(); 
      userStore.clearUserData();
      router.push('/login') 
    } 
  }
])

const toggleUserMenu = (event: Event) => {
  menu.value.toggle(event)
}

const searchProducts = () => {
  router.push('/produtos')
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- logo click routing pro inicio -->
        <div class="flex-shrink-0 cursor-pointer flex items-center gap-2" @click="router.push('/')">
          <i class="pi pi-bolt text-orange-600 dark:text-orange-400 text-2xl"></i>
          <span class="font-black text-xl tracking-tight text-gray-900 dark:text-white">HackStore</span>
        </div>

        <!-- barra de pesquisa que só aparece em telas grandes (desktop) -->
        <div class="hidden md:block flex-1 max-w-md mx-8">
          <span class="relative w-full">
            <i class="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
            <InputText 
              v-model="productStore.searchQuery" 
              placeholder="Buscar produtos..." 
              class="w-full !pl-12 pr-4 bg-gray-100 dark:bg-gray-800 border-none rounded-full"
              @keyup.enter="searchProducts"
            />
          </span>
        </div>

        <!-- botoes de interacao de conta/carrinho -->
        <div class="flex items-center gap-2 sm:gap-4">
          <Button 
            :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'" 
            text rounded 
            @click="toggleDarkMode" 
            :class="isDark ? 'text-yellow-400' : 'text-gray-600'"
            v-tooltip.bottom="isDark ? 'Modo claro' : 'Dark mode'"
          />
          
          <Button 
            icon="pi pi-heart" 
            text rounded 
            class="text-gray-600 dark:text-gray-300"
            @click="router.push('/favoritos')" 
            v-if="authStore.isAuthenticated"
            v-tooltip.bottom="'Meus favoritos'"
          />

          <!-- badge reativo atrelado a cartStore.totalItems -->
          <div class="relative">
            <Button 
              icon="pi pi-shopping-cart" 
              text rounded 
              class="text-gray-600 dark:text-gray-300"
              @click="router.push('/carrinho')"
              v-tooltip.bottom="'Carrinho'"
            />
            <Badge 
              v-if="totalItems > 0" 
              :value="totalItems" 
              severity="danger"
              class="absolute top-0 right-0 -tr-2 -mr-2"
            ></Badge>
          </div>

          <!-- logica de usuario logado -->
          <div v-if="authStore.isAuthenticated" class="ml-2">
            <Avatar 
              image="https://api.dicebear.com/9.x/notionists/svg?seed=Felix" 
              shape="circle" 
              class="cursor-pointer border-2 border-transparent hover:border-orange-500 transition-colors"
              @click="toggleUserMenu"
              v-tooltip.bottom="'Perfil'"
            />
            <Menu ref="menu" :model="userMenuItems" :popup="true" />
          </div>
          <Button 
            v-else 
            label="Entrar" 
            size="small"
            rounded
            @click="router.push('/login')" 
          />
        </div>
      </div>
      
      <!-- input de busca realocado em telas md e sm pro layout nao quebrar -->
      <div class="md:hidden pb-3">
        <span class="relative w-full flex">
          <i class="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
          <InputText 
            v-model="productStore.searchQuery" 
            placeholder="Buscar..." 
            class="w-full !pl-12 pr-4 bg-gray-100 dark:bg-gray-800 border-none rounded-full text-sm"
            @keyup.enter="searchProducts"
          />
        </span>
      </div>
    </div>
  </header>
</template>
