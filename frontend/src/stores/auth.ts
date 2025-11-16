import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apolloClient } from '@/plugins/apollo'
import { LOGIN, REGISTER, ME } from '@/graphql/queries/auth.queries'
import type { User } from '@/types/user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  async function login(email: string, password: string) {
    try {
      const { data } = await apolloClient.mutate({
        mutation: LOGIN,
        variables: {
          input: { email, password },
        },
      })

      if (data?.login) {
        token.value = data.login.access_token
        user.value = data.login.user
        localStorage.setItem('token', data.login.access_token)
        return data.login
      }
    } catch (error: any) {
      const message =
        error.graphQLErrors?.[0]?.message || error.message || 'Ошибка входа'
      throw new Error(message)
    }
  }

  async function register(email: string, password: string, name: string) {
    try {
      const { data } = await apolloClient.mutate({
        mutation: REGISTER,
        variables: {
          input: { email, password, name },
        },
      })

      if (data?.register) {
        token.value = data.register.access_token
        user.value = data.register.user
        localStorage.setItem('token', data.register.access_token)
        return data.register
      }
    } catch (error: any) {
      const message =
        error.graphQLErrors?.[0]?.message ||
        error.message ||
        'Ошибка регистрации'
      throw new Error(message)
    }
  }

  async function fetchMe() {
    if (!token.value) return

    try {
      const { data } = await apolloClient.query({
        query: ME,
        fetchPolicy: 'network-only',
      })

      if (data?.me) {
        user.value = data.me
      }
    } catch (error) {
      logout()
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    fetchMe,
    logout,
  }
})
