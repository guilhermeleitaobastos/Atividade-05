<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../stores/user.store'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import { useToast } from 'primevue/usetoast'

const userStore = useUserStore()
const toast = useToast()

const editing = ref(false)
const localName = ref(userStore.currentUser?.username || '')
const localEmail = ref(userStore.currentUser?.email || '')

const saveProfile = () => {
  if (userStore.currentUser) {
    userStore.currentUser.username = localName.value
    userStore.currentUser.email = localEmail.value
    editing.value = false
    toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Perfil atualizado com sucesso.', life: 3000 })
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
    
    <div class="mb-8 flex items-center gap-3">
      <i class="pi pi-user text-3xl text-orange-600 dark:text-orange-400"></i>
      <h1 class="text-3xl font-extrabold text-gray-900 dark:text-white">Meu Perfil</h1>
    </div>

    <div v-if="!userStore.isLoggedIn" class="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
      <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Você não está logado</h2>
      <Button label="Entrar Agora" @click="userStore.login" />
    </div>

    <div v-else class="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-12">
      
      <div class="flex flex-col items-center justify-start">
        <Avatar image="https://api.dicebear.com/9.x/notionists/svg?seed=Felix" size="xlarge" shape="circle" class="w-32 h-32 text-4xl mb-4 border-4 border-orange-100 dark:border-orange-900" />
        <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ userStore.currentUser?.username }}</h2>
        <span class="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded-full dark:bg-orange-900/50 dark:text-orange-300 mt-2">
          {{ userStore.currentUser?.role }}
        </span>
      </div>

      <div class="flex-1 space-y-6">
        <div class="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-4">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Dados Pessoais</h3>
          <Button v-if="!editing" icon="pi pi-pencil" text rounded @click="editing = true" v-tooltip="'Editar'" />
        </div>

        <div class="grid grid-cols-1 gap-6">
          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-gray-700 dark:text-gray-300">Nome Completo</label>
            <InputText v-model="localName" :disabled="!editing" class="w-full bg-gray-50 dark:bg-gray-900" />
          </div>
          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-gray-700 dark:text-gray-300">Email</label>
            <InputText v-model="localEmail" :disabled="!editing" class="w-full bg-gray-50 dark:bg-gray-900" />
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-4" v-if="editing">
          <Button label="Cancelar" severity="secondary" text @click="editing = false" />
          <Button label="Salvar Alterações" @click="saveProfile" />
        </div>
      </div>
    </div>

  </div>
</template>
