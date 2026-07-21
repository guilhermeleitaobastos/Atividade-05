import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  // ÁREA DO CONSUMIDOR (Consumer Layout)
  {
    path: '/',
    component: () => import('../layouts/ConsumerLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('../views/HomeView.vue') },
      {
        path: 'produtos',
        name: 'ProductList',
        component: () => import('../views/ProductListView.vue'),
      },
      {
        path: 'produto/:id',
        name: 'ProductDetail',
        component: () => import('../views/ProductDetailView.vue'),
      },
      {
        path: 'carrinho',
        name: 'Cart',
        component: () => import('../views/CartView.vue'),
      },
      {
        path: 'checkout',
        name: 'Checkout',
        component: () => import('../views/CheckoutView.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'favoritos',
        name: 'Favorites',
        component: () => import('../views/FavoritesView.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'perfil',
        name: 'Profile',
        component: () => import('../views/ProfileView.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'pedidos',
        name: 'Orders',
        component: () => import('../views/OrdersView.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('../views/LoginView.vue'),
      },
      {
        path: 'registro',
        name: 'Register',
        component: () => import('../views/RegisterView.vue'),
      },
    ],
  },
]

import { useAuthStore } from '../stores/auth.store'

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    // Sempre scrolla pro top na mudança de rota
    return { top: 0, behavior: 'smooth' }
  }
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Redireciona para login salvando a rota de origem
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if ((to.name === 'Login' || to.name === 'Register') && authStore.isAuthenticated) {
    // Se já estiver logado, não precisa ver login/registro
    next({ name: 'Home' })
  } else {
    next()
  }
})

export default router
