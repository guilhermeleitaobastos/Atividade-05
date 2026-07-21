<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

// PrimeVue Components
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'

// Vuelidate
import { useVuelidate } from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const toast = useToast()

const state = reactive({
  email: '',
  password: '',
})

const rules = {
  email: { required, email },
  password: { required },
}

const v$ = useVuelidate(rules, state)

const loading = ref(false)

async function handleSubmit() {
  const isFormCorrect = await v$.value.$validate()
  if (!isFormCorrect) return

  loading.value = true

  const result = await authStore.login(state.email, state.password)

  loading.value = false

  if (result.success) {
    toast.add({
      severity: 'success',
      summary: 'Sucesso',
      detail: 'Login realizado com sucesso!',
      life: 3000
    })
    
    const redirectPath = (route.query.redirect as string) || '/'
    router.push(redirectPath)
  } else {
    toast.add({
      severity: 'error',
      summary: 'Erro',
      detail: result.message || 'E-mail ou senha inválidos',
      life: 5000
    })
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
    <Card class="w-full max-w-md shadow-lg border-none">
      <template #title>
        <h1 class="text-2xl font-bold text-center text-slate-800">Acessar Conta</h1>
      </template>
      <template #subtitle>
        <p class="text-center text-slate-500">Entre com suas credenciais para continuar</p>
      </template>

      <template #content>
        <form @submit.prevent="handleSubmit" class="flex flex-col gap-4 mt-4">
          <div class="flex flex-col gap-1">
            <label for="email" class="font-medium text-slate-700">E-mail</label>
            <InputText
              id="email"
              v-model="state.email"
              type="email"
              placeholder="exemplo@email.com"
              :class="{ 'border-red-500 focus:ring-red-500': v$.email.$error }"
              class="w-full transition-all duration-200"
              aria-describedby="email-error"
            />
            <small v-if="v$.email.$error" id="email-error" class="text-red-500 text-sm">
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
              placeholder="Sua senha"
              class="w-full"
              inputClass="w-full"
              :class="{ 'border-red-500 focus:ring-red-500': v$.password.$error }"
              aria-describedby="password-error"
            />
            <small v-if="v$.password.$error" id="password-error" class="text-red-500 text-sm">
              Senha é obrigatória.
            </small>
          </div>

          <Button
            type="submit"
            label="Entrar"
            :loading="loading"
            :disabled="v$.$invalid && v$.$dirty"
            class="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 border-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          />

          <div class="mt-4 text-center">
            <p class="text-slate-600">
              Não tem uma conta?
              <router-link to="/registro" class="text-indigo-600 font-semibold hover:underline">
                Cadastre-se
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
