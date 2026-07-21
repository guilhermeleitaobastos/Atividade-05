<template>
  <div class="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-orange-600 to-amber-800 text-white">
    <Carousel :value="banners" :numVisible="1" :numScroll="1" circular :autoplayInterval="6000" class="h-full w-full">
      <template #item="slotProps">
        <div 
          class="flex items-center w-full min-h-[300px] md:min-h-[400px] relative cursor-pointer group" 
          @click="goToProduct(slotProps.data.id)"
        >
          <!-- SVG background injetado via código pra não carregar img extra gigante -->
          <div class="absolute inset-0 opacity-20">
            <svg class="h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" version="1.1" viewBox="0 0 256 256" x="0px" y="0px">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
                  <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path fill="url(#grad1)" d="M0,0 L256,0 L256,256 L0,256 L0,0 Z"></path>
            </svg>
          </div>
          
          <div class="relative z-10 p-8 md:p-16 max-w-2xl flex-1 flex flex-col justify-center h-full">
            <span class="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs md:text-sm font-semibold tracking-wider mb-4 border border-white/30 backdrop-blur-sm uppercase w-max">
              {{ slotProps.data.tag }}
            </span>
            <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md leading-tight group-hover:text-orange-200 transition-colors">
              {{ slotProps.data.title }}
            </h1>
            <p class="text-base md:text-xl text-orange-100 mb-8 max-w-lg drop-shadow">
              {{ slotProps.data.desc }}
            </p>
            <div class="flex gap-4">
              <Button label="Comprar Agora" severity="contrast" rounded size="large" />
              <Button label="Detalhes" outlined class="text-white border-white hover:bg-white/10" rounded size="large" />
            </div>
          </div>

          <!-- imagem visual secundária que some em telas pequenas (mobile first) -->
          <div 
            class="hidden md:block absolute right-0 bottom-0 h-full w-5/12 bg-no-repeat bg-contain bg-bottom transition-transform duration-700 group-hover:scale-105" 
            :style="{ backgroundImage: `url(${slotProps.data.img})`, opacity: 0.85, mixBlendMode: 'luminosity' }"
          >
          </div>
        </div>
      </template>
    </Carousel>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import Carousel from 'primevue/carousel'

defineOptions({
  name: 'AppBanner'
})

const router = useRouter()

// 1 notebook, 1 smartphone e 1 kit de livros baseados nos IDs do mock
const banners = ref([
  { 
    id: 2, 
    title: 'Notebook Pro 15', 
    desc: 'Desempenho máximo para o seu dia a dia. Potência e elegância combinados.', 
    tag: 'OFERTA IMPERDÍVEL', 
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60' 
  },
  { 
    id: 1, 
    title: 'Smartphone Premium X', 
    desc: 'Tecnologia do Futuro, Hoje nas suas Mãos. IA integrada e câmeras impressionantes.', 
    tag: 'LANÇAMENTO EXCLUSIVO', 
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60' 
  },
  { 
    id: 8, 
    title: 'O Senhor dos Anéis', 
    desc: 'Edição de colecionador em volume único. A jornada completa para a sua estante.', 
    tag: 'SELEÇÃO ESPECIAL', 
    img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop&q=60' 
  }
])

const goToProduct = (id: number) => {
  router.push(`/produto/${id}`)
}
</script>

<style scoped>
:deep(.p-carousel-indicators) {
  padding-bottom: 1rem;
}
</style>
