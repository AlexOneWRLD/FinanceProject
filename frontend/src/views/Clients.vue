<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <div class="d-flex justify-space-between align-center mb-4">
          <h1 class="text-h4">Клиенты и студенты</h1>
          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
            @click="openCreateDialog"
          >
            Добавить клиента
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="3">
        <v-card>
          <v-card-text>
            <div class="text-h3 text-primary">{{ stats.total }}</div>
            <div class="text-subtitle-1 text-grey">Всего клиентов</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="3">
        <v-card>
          <v-card-text>
            <div class="text-h3 text-success">{{ stats.students }}</div>
            <div class="text-subtitle-1 text-grey">Студенты</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="3">
        <v-card>
          <v-card-text>
            <div class="text-h3 text-info">{{ stats.corporate }}</div>
            <div class="text-subtitle-1 text-grey">Корпоративные</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-row>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="search"
                  prepend-inner-icon="mdi-magnify"
                  label="Поиск"
                  single-line
                  hide-details
                  variant="outlined"
                  density="compact"
                />
              </v-col>
              <v-col cols="12" md="3">
                <v-select
                  v-model="filterType"
                  :items="typeOptions"
                  label="Тип клиента"
                  variant="outlined"
                  density="compact"
                  hide-details
                  clearable
                />
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-data-table
              :headers="headers"
              :items="filteredClients"
              :loading="loading"
              :search="search"
              class="elevation-0"
            >
              <template #[`item.type`]="{ item }">
                <v-chip :color="getTypeColor(item.type)" size="small">
                  {{ getTypeText(item.type) }}
                </v-chip>
              </template>

              <template #[`item.email`]="{ item }">
                <span v-if="item.email">{{ item.email }}</span>
                <span v-else class="text-grey">—</span>
              </template>

              <template #[`item.phone`]="{ item }">
                <span v-if="item.phone">{{ item.phone }}</span>
                <span v-else class="text-grey">—</span>
              </template>

              <template #[`item.createdAt`]="{ item }">
                {{ new Date(item.createdAt).toLocaleDateString('ru-RU') }}
              </template>

              <template #[`item.actions`]="{ item }">
                <v-btn
                  icon="mdi-pencil"
                  size="small"
                  variant="text"
                  @click="editClient(item)"
                />
                <v-btn
                  icon="mdi-delete"
                  size="small"
                  variant="text"
                  color="error"
                  @click="confirmDelete(item)"
                />
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Диалог создания/редактирования -->
    <v-dialog v-model="dialog" max-width="600px" scrollable>
      <v-card>
        <v-card-title>
          <span class="text-h5">{{
            editMode ? 'Редактировать клиента' : 'Новый клиент'
          }}</span>
        </v-card-title>
        <v-card-text>
          <v-form ref="formRef" @submit.prevent="saveClient">
            <v-text-field
              v-model="form.name"
              label="Имя / Название компании"
              :rules="[
                (v) => !!v || 'Имя обязательно',
                (v) => v?.length >= 2 || 'Минимум 2 символа',
                (v) => v?.length <= 100 || 'Максимум 100 символов',
              ]"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
              required
            />

            <v-select
              v-model="form.type"
              :items="typeOptions"
              label="Тип клиента"
              :rules="[(v) => !!v || 'Тип обязателен']"
              prepend-inner-icon="mdi-shape"
              variant="outlined"
              class="mb-3"
              required
            />

            <v-text-field
              v-model="form.email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              class="mb-3"
              :rules="[
                (v) => !v || /.+@.+\..+/.test(v) || 'Email должен быть корректным',
                (v) => !v || v.length <= 100 || 'Максимум 100 символов',
              ]"
            />

            <v-text-field
              v-model="form.phone"
              label="Телефон"
              type="tel"
              prepend-inner-icon="mdi-phone"
              variant="outlined"
              class="mb-3"
              placeholder="+7 (999) 123-45-67"
              hint="Начните вводить номер, +7 добавится автоматически"
              persistent-hint
              @input="formatPhoneNumber"
              @focus="onPhoneFocus"
              :rules="phoneRules"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="dialog = false">Отмена</v-btn>
          <v-btn color="primary" @click="saveClient" :loading="saving">
            {{ editMode ? 'Сохранить' : 'Создать' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Диалог подтверждения удаления -->
    <v-dialog v-model="deleteDialog" max-width="500px">
      <v-card>
        <v-card-title class="text-h5">Подтверждение удаления</v-card-title>
        <v-card-text>
          Вы уверены, что хотите удалить клиента "{{ clientToDelete?.name }}"?
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="deleteDialog = false">Отмена</v-btn>
          <v-btn color="error" @click="deleteClient" :loading="deleting"
            >Удалить</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar для уведомлений -->
    <v-snackbar v-model="snackbar" :color="snackbarColor" :timeout="3000">
      {{ snackbarText }}
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { apolloClient } from '@/plugins/apollo'
import {
  GET_CLIENTS,
  CREATE_CLIENT,
  UPDATE_CLIENT,
  DELETE_CLIENT,
} from '@/graphql/queries/clients.queries'

interface Client {
  id: string
  name: string
  email?: string
  phone?: string
  type: string
  createdAt: string
  updatedAt: string
}

interface ClientForm {
  name: string
  email: string
  phone: string
  type: string
}

const clients = ref<Client[]>([])
const loading = ref(false)
const saving = ref(false)
const deleting = ref(false)
const dialog = ref(false)
const deleteDialog = ref(false)
const editMode = ref(false)
const search = ref('')
const filterType = ref<string | null>(null)
const formRef = ref()

const form = ref<ClientForm>({
  name: '',
  email: '',
  phone: '',
  type: 'STUDENT',
})

const editingId = ref<string | null>(null)
const clientToDelete = ref<Client | null>(null)

const snackbar = ref(false)
const snackbarText = ref('')
const snackbarColor = ref('success')

const headers = [
  { title: 'Имя', key: 'name' },
  { title: 'Тип', key: 'type' },
  { title: 'Email', key: 'email' },
  { title: 'Телефон', key: 'phone' },
  { title: 'Дата создания', key: 'createdAt' },
  { title: 'Действия', key: 'actions', sortable: false },
]

const typeOptions = [
  { value: 'STUDENT', title: 'Студент' },
  { value: 'CORPORATE', title: 'Корпоративный' },
]

const filteredClients = computed(() => {
  if (!filterType.value) return clients.value
  return clients.value.filter((client) => client.type === filterType.value)
})

const stats = computed(() => {
  const total = clients.value.length
  const students = clients.value.filter((c) => c.type === 'STUDENT').length
  const corporate = clients.value.filter((c) => c.type === 'CORPORATE').length

  return { total, students, corporate }
})

function getTypeColor(type: string) {
  return type === 'STUDENT' ? 'success' : 'info'
}

function getTypeText(type: string) {
  return type === 'STUDENT' ? 'Студент' : 'Корпоративный'
}

function openCreateDialog() {
  editMode.value = false
  form.value = {
    name: '',
    email: '',
    phone: '',
    type: 'STUDENT',
  }
  dialog.value = true
}

function editClient(client: Client) {
  editMode.value = true
  editingId.value = client.id
  form.value = {
    name: client.name,
    email: client.email || '',
    phone: client.phone || '',
    type: client.type,
  }
  dialog.value = true
}

function confirmDelete(client: Client) {
  clientToDelete.value = client
  deleteDialog.value = true
}

async function loadClients() {
  loading.value = true
  try {
    const { data } = await apolloClient.query({
      query: GET_CLIENTS,
      fetchPolicy: 'network-only',
    })
    clients.value = data.clients || []
  } catch (error: any) {
    showSnackbar(`Ошибка загрузки клиентов: ${error.message}`, 'error')
    clients.value = []
  } finally {
    loading.value = false
  }
}

async function saveClient() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  saving.value = true
  try {
    const clientData = {
      name: form.value.name,
      email: form.value.email || null,
      phone: form.value.phone || null,
      type: form.value.type,
    }

    if (editMode.value && editingId.value) {
      await apolloClient.mutate({
        mutation: UPDATE_CLIENT,
        variables: {
          id: editingId.value,
          updateClientInput: clientData,
        },
      })
      showSnackbar('Клиент успешно обновлен', 'success')
    } else {
      await apolloClient.mutate({
        mutation: CREATE_CLIENT,
        variables: {
          createClientInput: clientData,
        },
      })
      showSnackbar('Клиент успешно создан', 'success')
    }

    dialog.value = false
    await loadClients()
  } catch (error: any) {
    showSnackbar(`Ошибка сохранения: ${error.message}`, 'error')
  } finally {
    saving.value = false
  }
}

async function deleteClient() {
  if (!clientToDelete.value) return

  deleting.value = true
  try {
    await apolloClient.mutate({
      mutation: DELETE_CLIENT,
      variables: {
        id: clientToDelete.value.id,
      },
    })
    showSnackbar('Клиент успешно удален', 'success')
    deleteDialog.value = false
    await loadClients()
  } catch (error: any) {
    showSnackbar(`Ошибка удаления: ${error.message}`, 'error')
  } finally {
    deleting.value = false
  }
}

function showSnackbar(text: string, color: string) {
  snackbarText.value = text
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => {
  loadClients()
})
</script>
