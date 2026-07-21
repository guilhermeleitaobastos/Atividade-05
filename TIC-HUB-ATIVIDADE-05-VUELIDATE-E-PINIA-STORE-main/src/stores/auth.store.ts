import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { User } from '../model/user.model'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  
  const isAuthenticated = computed(() => !!token.value && !!user.value)

  async function login(email: string, password: string): Promise<{ success: boolean; message?: string }> {
    // Simulação de delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email === 'admin@email.com' && password === '123456') {
      const mockUser = new User(1, 'Admin User', email, 'ADMIN')
      const mockToken = 'mocked-jwt-token-admin'
      
      setUser(mockUser, mockToken)
      return { success: true }
    } else if (email === 'user@email.com' && password === '123456') {
      const mockUser = new User(2, 'Regular User', email, 'CLIENTE')
      const mockToken = 'mocked-jwt-token-user'
      
      setUser(mockUser, mockToken)
      return { success: true }
    } else {
      return { success: false, message: 'E-mail ou senha inválidos' }
    }
  }

  async function register(name: string, email: string, _password: string): Promise<{ success: boolean; message?: string }> {
    // Simulação de delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simulação de registro
    const newUser = new User(Math.floor(Math.random() * 1000), name, email, 'CLIENTE')
    const mockToken = 'mocked-jwt-token-new-user'
    
    setUser(newUser, mockToken)
    return { success: true }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  function setUser(newUser: User, newToken: string) {
    user.value = newUser
    token.value = newToken
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))
  }

  // Restaurar estado ao carregar a store
  const savedUser = localStorage.getItem('user')
  if (savedUser && token.value) {
    try {
      const parsed = JSON.parse(savedUser)
      user.value = new User(parsed.id, parsed.username, parsed.email, parsed.role)
    } catch {
      logout()
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout
  }
})
