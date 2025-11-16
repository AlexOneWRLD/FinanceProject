<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" temporary>
      <v-list>
        <v-list-item prepend-icon="mdi-view-dashboard" title="Дашборд" to="/" />
        <v-list-item
          prepend-icon="mdi-cash-multiple"
          title="Транзакции"
          to="/transactions"
        />
        <v-list-item
          prepend-icon="mdi-tag-multiple"
          title="Категории"
          to="/categories"
        />
        <v-list-item
          prepend-icon="mdi-folder-multiple"
          title="Проекты"
          to="/projects"
        />
        <v-list-item
          prepend-icon="mdi-account-group"
          title="Клиенты"
          to="/clients"
        />
      </v-list>

      <template v-slot:append>
        <v-divider />
        <v-list>
          <v-list-item>
            <v-list-item-title>{{
              authStore.user?.name || 'Пользователь'
            }}</v-list-item-title>
            <v-list-item-subtitle>{{
              authStore.user?.email
            }}</v-list-item-subtitle>
          </v-list-item>
          <v-list-item
            prepend-icon="mdi-logout"
            title="Выход"
            @click="handleLogout"
          />
        </v-list>
      </template>
    </v-navigation-drawer>

    <v-app-bar color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title>EduFinance Manager</v-toolbar-title>
      <v-spacer />
      <v-chip color="success" class="mr-2" variant="flat" v-if="authStore.user">
        {{ authStore.user.name }}
      </v-chip>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>

    <v-footer color="primary" app>
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="12" md="4" class="text-center text-md-left">
            <div class="d-flex align-center justify-center justify-md-start">
              <a
                href="http://digiedu.center"
                target="_blank"
                rel="noopener noreferrer"
              >
                <v-img
                  src="http://digiedu.center/img/logo.svg"
                  alt="ООО Центр Цифровых и Образовательных Решений"
                  max-width="180"
                  contain
                  class="mb-2"
                />
              </a>
            </div>
          </v-col>

          <v-col cols="12" md="4" class="text-center">
            <div class="text-body-2 white--text mb-2">
              <strong>ООО "Центр Цифровых и Образовательных Решений"</strong>
            </div>
            <div class="text-caption white--text mb-1" style="opacity: 0.9">
              111024, г. Москва, ул. Авиамоторная, д. 50 стр. 2
            </div>
            <div class="text-caption white--text">
              EduFinance Manager © {{ new Date().getFullYear() }}
            </div>
          </v-col>

          <v-col cols="12" md="4" class="text-center text-md-right">
            <div class="text-body-2 white--text mb-1">
              <v-icon size="small" color="white" class="mr-1">mdi-email</v-icon>
              <a
                href="mailto:ceo@edudigi.ru"
                class="text-white text-decoration-none"
                >ceo@edudigi.ru</a
              >
            </div>
            <div class="text-caption white--text mb-1">
              <v-icon size="small" color="white" class="mr-1"
                >mdi-briefcase</v-icon
              >
              <a
                href="mailto:job@digiedu.center"
                class="text-white text-decoration-none"
                >job@digiedu.center</a
              >
            </div>
            <div class="text-caption white--text">
              <v-icon size="small" color="white" class="mr-1">mdi-phone</v-icon>
              +7 499 397-79-34
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const drawer = ref(false)
const router = useRouter()
const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>
