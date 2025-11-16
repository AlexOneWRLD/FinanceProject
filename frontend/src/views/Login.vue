<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card>
          <v-card-title class="text-h5 text-center pa-6">
            EduFinance Manager
          </v-card-title>
          <v-card-subtitle class="text-center">
            Вход в систему
          </v-card-subtitle>

          <v-card-text>
            <v-form ref="loginForm" @submit.prevent="handleLogin">
              <v-text-field
                v-model="email"
                label="Email"
                type="email"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                :rules="emailRules"
                :error-messages="errors.email"
                autocomplete="email"
                required
              />

              <v-text-field
                v-model="password"
                label="Пароль"
                :type="showLoginPassword ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="
                  showLoginPassword ? 'mdi-eye-off' : 'mdi-eye'
                "
                @click:append-inner="showLoginPassword = !showLoginPassword"
                variant="outlined"
                :rules="[(v: string) => !!v || 'Пароль обязателен']"
                :error-messages="errors.password"
                autocomplete="current-password"
                required
                class="mt-4"
              />

              <v-alert
                v-if="error"
                type="error"
                variant="tonal"
                class="mt-4"
                closable
                @click:close="error = ''"
              >
                {{ error }}
              </v-alert>

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                class="mt-4"
                :loading="loading"
              >
                Войти
              </v-btn>

              <div class="text-center mt-4">
                <v-btn variant="text" size="small" color="grey">
                  Забыли пароль?
                </v-btn>
              </div>
            </v-form>
          </v-card-text>

          <v-card-actions class="justify-center pb-4">
            <v-btn variant="text" @click="toggleRegisterForm">
              {{
                showRegister
                  ? 'Уже есть аккаунт?'
                  : 'Нет аккаунта? Зарегистрироваться'
              }}
            </v-btn>
          </v-card-actions>

          <v-expand-transition>
            <v-card-text v-if="showRegister">
              <v-divider class="mb-4" />
              <div class="text-h6 mb-4">Регистрация нового пользователя</div>

              <v-form ref="registerForm" @submit.prevent="handleRegister">
                <v-text-field
                  v-model="registerName"
                  label="Имя и фамилия"
                  prepend-inner-icon="mdi-account"
                  variant="outlined"
                  :rules="nameRules"
                  :error-messages="registerErrors.name"
                  required
                />

                <v-text-field
                  v-model="registerEmail"
                  label="Email"
                  type="email"
                  prepend-inner-icon="mdi-email"
                  variant="outlined"
                  :rules="emailRules"
                  :error-messages="registerErrors.email"
                  class="mt-4"
                  required
                />

                <v-text-field
                  v-model="registerPassword"
                  label="Пароль"
                  :type="showPassword ? 'text' : 'password'"
                  prepend-inner-icon="mdi-lock"
                  :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showPassword = !showPassword"
                  variant="outlined"
                  :rules="passwordRules"
                  :error-messages="registerErrors.password"
                  class="mt-4"
                  hint="Минимум 6 символов"
                  required
                />

                <v-text-field
                  v-model="confirmPassword"
                  label="Подтверждение пароля"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  prepend-inner-icon="mdi-lock-check"
                  :append-inner-icon="
                    showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'
                  "
                  @click:append-inner="
                    showConfirmPassword = !showConfirmPassword
                  "
                  variant="outlined"
                  :rules="confirmPasswordRules"
                  class="mt-4"
                  required
                />

                <v-alert
                  v-if="registerError"
                  type="error"
                  variant="tonal"
                  class="mt-4"
                  closable
                  @click:close="registerError = ''"
                >
                  {{ registerError }}
                </v-alert>

                <v-alert
                  v-if="registerSuccess"
                  type="success"
                  variant="tonal"
                  class="mt-4"
                >
                  Регистрация успешна! Перенаправление...
                </v-alert>

                <v-btn
                  type="submit"
                  color="success"
                  size="large"
                  block
                  class="mt-4"
                  :loading="registerLoading"
                  :disabled="!isRegisterFormValid"
                >
                  Создать аккаунт
                </v-btn>
              </v-form>
            </v-card-text>
          </v-expand-transition>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// Login form
const loginForm = ref()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const errors = ref<{ email?: string; password?: string }>({})
const showLoginPassword = ref(false)

// Register form
const registerForm = ref()
const registerName = ref('')
const registerEmail = ref('')
const registerPassword = ref('')
const confirmPassword = ref('')
const showRegister = ref(false)
const registerLoading = ref(false)
const registerError = ref('')
const registerSuccess = ref(false)
const registerErrors = ref<{
  name?: string
  email?: string
  password?: string
}>({})
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Validation rules
const nameRules = [
  (v: string) => !!v || 'Имя обязательно',
  (v: string) => v.length >= 2 || 'Имя должно содержать минимум 2 символа',
  (v: string) => v.length <= 100 || 'Имя слишком длинное',
]

const emailRules = [
  (v: string) => !!v || 'Email обязателен',
  (v: string) => /.+@.+\..+/.test(v) || 'Email должен быть корректным',
]

const passwordRules = [
  (v: string) => !!v || 'Пароль обязателен',
  (v: string) => v.length >= 6 || 'Пароль должен содержать минимум 6 символов',
  (v: string) => v.length <= 100 || 'Пароль слишком длинный',
]

const confirmPasswordRules = [
  (v: string) => !!v || 'Подтверждение пароля обязательно',
  (v: string) => v === registerPassword.value || 'Пароли не совпадают',
]

const isRegisterFormValid = computed(() => {
  return (
    registerName.value.length >= 2 &&
    /.+@.+\..+/.test(registerEmail.value) &&
    registerPassword.value.length >= 6 &&
    confirmPassword.value === registerPassword.value
  )
})

async function handleLogin() {
  error.value = ''
  errors.value = {}
  loading.value = true

  try {
    await authStore.login(email.value, password.value)
    router.push('/')
  } catch (err: any) {
    error.value = err.message || 'Ошибка входа'
  } finally {
    loading.value = false
  }
}

async function handleRegister() {
  registerError.value = ''
  registerErrors.value = {}
  registerSuccess.value = false

  // Validate form
  const { valid } = await registerForm.value.validate()
  if (!valid) {
    return
  }

  registerLoading.value = true

  try {
    await authStore.register(
      registerEmail.value,
      registerPassword.value,
      registerName.value,
    )
    registerSuccess.value = true

    // Clear form
    registerName.value = ''
    registerEmail.value = ''
    registerPassword.value = ''
    confirmPassword.value = ''

    // Redirect after 1.5 seconds
    setTimeout(() => {
      router.push('/')
    }, 1500)
  } catch (err: any) {
    registerError.value = err.message || 'Ошибка регистрации'

    // Parse specific field errors if available
    if (err.message.includes('email')) {
      registerErrors.value.email = err.message
    }
  } finally {
    registerLoading.value = false
  }
}

// Clear register form when switching between login/register
function toggleRegisterForm() {
  showRegister.value = !showRegister.value

  if (showRegister.value) {
    // Clear form when opening
    registerName.value = ''
    registerEmail.value = ''
    registerPassword.value = ''
    confirmPassword.value = ''
    registerError.value = ''
    registerErrors.value = {}
    registerSuccess.value = false
  }
}
</script>
