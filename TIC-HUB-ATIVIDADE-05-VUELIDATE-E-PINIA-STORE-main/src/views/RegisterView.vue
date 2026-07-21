<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

// PrimeVue Components
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'

// Vuelidate
import { useVuelidate } from '@vuelidate/core'
import { required, email, minLength, sameAs } from '@vuelidate/validators'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const state = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const rules = computed(() => ({
  name: { required },
  email: { required, email },
  password: { required, minLength: minLength(6) },
  confirmPassword: { 
    required, 
    sameAs: sameAs(state.password) 
  }
}))

const v$ = useVuelidate(rules, state)

const loading = ref(false)

async function handleSubmit() {
  const isFormCorrect = await v$.value.$validate()
  if (!isFormCorrect) return

  loading.value = true
  
  const result = await authStore.register(state.name, state.email, state.password)
  
  loading.value = false
  
  if (result.success) {
    toast.add({
      severity: 'success',
      summary: 'Sucesso',
      detail: 'Conta criada com sucesso! Bem-vindo.',
      life: 3000
    })
    router.push('/')
  } else {
    toast.add({
      severity: 'error',
      summary: 'Erro',
      detail: result.message || 'Erro ao realizar cadastro',
      life: 5000
    })
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
    <Card class="w-full max-w-md shadow-lg border-none">
      <template #title>
        <h1 class="text-2xl font-bold text-center text-slate-800">Criar Conta</h1>
      </template>
      <template #subtitle>
        <p class="text-center text-slate-500">Preencha os dados abaixo para se cadastrar</p>
      </template>
      
      <template #content>
        <form @submit.prevent="handleSubmit" class="flex flex-col gap-4 mt-4">
          <div class="flex flex-col gap-1">
            <label for="name" class="font-medium text-slate-700">Nome Completo</label>
            <InputText 
              id="name" 
              v-model="state.name" 
              placeholder="Seu nome"
              :class="{ 'border-red-500 focus:ring-red-500': v$.name.$error }"
              class="w-full transition-all duration-200"
            />
            <small v-if="v$.name.$error" class="text-red-500 text-sm">
              Nome é obrigatório.
            </small>
          </div>

          <div class="flex flex-col gap-1">
            <label for="email" class="font-medium text-slate-700">E-mail</label>
            <InputText 
              id="email" 
              v-model="state.email" 
              type="email" 
              placeholder="exemplo@email.com"
              :class="{ 'border-red-500 focus:ring-red-500': v$.email.$error }"
              class="w-full transition-all duration-200"
            />
            <small v-if="v$.email.$error" class="text-red-500 text-sm">
              <span v-if="v$.email.required.$invalid">O e-mail é obrigatório.</span>
              <span v-else-if="v$.email.email.$invalid">Insira um e-mail válido.</span>
            </small>
          </div>

          <div class="flex flex-col gap-1">
            <label for="password" class="font-medium text-slate-700">Senha</label>
            <Password 
              id="password" 
              v-model="state.password" 
              toggleMask 
              :feedback="false"
              placeholder="Mínimo de 6 caracteres"
              class="w-full"
              inputClass="w-full transition-all duration-200"
              :class="{ 'border-red-500 focus:ring-red-500': v$.password.$error }"
            />
            <small v-if="v$.password.$error" class="text-red-500 text-sm">
              <span v-if="v$.password.required.$invalid">Senha é obrigatória.</span>
              <span v-else-if="v$.password.minLength.$invalid">A senha deve ter pelo menos 6 caracteres.</span>
            </small>
          </div>

          <div class="flex flex-col gap-1">
            <label for="confirmPassword" class="font-medium text-slate-700">Confirmar Senha</label>
            <Password 
              id="confirmPassword" 
              v-model="state.confirmPassword" 
              toggleMask 
              :feedback="false"
              placeholder="Confirme sua senha"
              class="w-full"
              inputClass="w-full transition-all duration-200"
              :class="{ 'border-red-500 focus:ring-red-500': v$.confirmPassword.$error }"
            />
            <small v-if="v$.confirmPassword.$error" class="text-red-500 text-sm">
              <span v-if="v$.confirmPassword.required.$invalid">Confirmação é obrigatória.</span>
              <span v-else-if="v$.confirmPassword.sameAs.$invalid">As senhas não coincidem.</span>
            </small>
          </div>

          <Button 
            type="submit" 
            label="Cadastrar" 
            :loading="loading" 
            :disabled="v$.$invalid && v$.$dirty"
            class="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 border-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          />

          <div class="mt-4 text-center">
            <p class="text-slate-600">
              Já tem uma conta? 
              <router-link to="/login" class="text-emerald-600 font-semibold hover:underline">
                Faça Login
              </router-link>
            </p>
          </div>
        </form>
      </template>
    </Card>
  </div>
</template>

<style scoped>
:deep(.p-password-input) {
  width: 100%;
}
</style>
