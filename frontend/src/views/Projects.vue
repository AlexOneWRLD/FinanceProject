<template>
  <div>
    <v-row>
      <v-col cols="12" md="8">
        <h1 class="text-h4">Проекты</h1>
      </v-col>
      <v-col cols="12" md="4" class="text-right">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="openCreateDialog"
        >
          Добавить проект
        </v-btn>
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12" md="4">
        <v-select
          v-model="filters.status"
          :items="statusOptions"
          label="Статус"
          clearable
          variant="outlined"
          density="compact"
        />
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card>
          <v-data-table
            :headers="headers"
            :items="projects"
            :loading="loading"
            no-data-text="Нет проектов"
          >
            <template #[`item.status`]="{ item }">
              <v-chip :color="getStatusColor(item.status)" size="small">
                {{ getStatusText(item.status) }}
              </v-chip>
            </template>
            <template #[`item.budget`]="{ item }">
              {{ formatCurrency(item.budget) }}
            </template>
            <template #[`item.startDate`]="{ item }">
              {{ formatDate(item.startDate) }}
            </template>
            <template #[`item.endDate`]="{ item }">
              {{ item.endDate ? formatDate(item.endDate) : '—' }}
            </template>
            <template #[`item.actions`]="{ item }">
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                @click="editProject(item)"
              />
              <v-btn
                icon="mdi-delete"
                size="small"
                variant="text"
                color="error"
                @click="deleteProject(item)"
              />
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Dialog для создания/редактирования проекта -->
    <v-dialog v-model="showDialog" max-width="700">
      <v-card>
        <v-card-title
          >{{
            editingProject ? 'Редактировать' : 'Создать'
          }}
          проект</v-card-title
        >
        <v-card-text>
          <v-form ref="formRef">
            <v-text-field
              v-model="form.name"
              label="Название проекта"
              variant="outlined"
              :rules="[
                (v) => !!v || 'Название обязательно',
                (v) => v?.length >= 3 || 'Минимум 3 символа',
                (v) => v?.length <= 100 || 'Максимум 100 символов',
              ]"
              required
            />

            <v-textarea
              v-model="form.description"
              label="Описание"
              variant="outlined"
              class="mt-4"
              rows="3"
              :rules="[
                (v) => !v || v.length <= 1000 || 'Максимум 1000 символов',
              ]"
            />

            <v-select
              v-model="form.status"
              :items="statusOptions"
              label="Статус"
              variant="outlined"
              class="mt-4"
              :rules="[(v) => !!v || 'Статус обязателен']"
              required
            />

            <v-text-field
              v-model.number="form.budget"
              label="Бюджет"
              type="number"
              variant="outlined"
              prepend-inner-icon="mdi-currency-rub"
              class="mt-4"
              :rules="[
                (v) => v === null || v === undefined || v >= 0 || 'Бюджет не может быть отрицательным',
                (v) => v === null || v === undefined || v <= 999999999 || 'Бюджет слишком большой',
              ]"
            />

            <v-text-field
              v-model="form.startDate"
              label="Дата начала"
              type="date"
              variant="outlined"
              class="mt-4"
              :rules="[(v) => !!v || 'Дата начала обязательна']"
              required
            />

            <v-text-field
              v-model="form.endDate"
              label="Дата окончания (необязательно)"
              type="date"
              variant="outlined"
              class="mt-4"
              :rules="[
                (v) => !v || !form.startDate || v >= form.startDate || 'Дата окончания должна быть позже даты начала',
              ]"
            />

            <v-alert
              v-if="formError"
              type="error"
              variant="tonal"
              class="mt-4"
              closable
              @click:close="formError = ''"
            >
              {{ formError }}
            </v-alert>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="showDialog = false">Отмена</v-btn>
          <v-btn color="primary" @click="saveProject">Сохранить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { apolloClient } from '@/plugins/apollo'
import {
  GET_PROJECTS,
  CREATE_PROJECT,
  UPDATE_PROJECT,
  DELETE_PROJECT,
} from '@/graphql/queries/projects.queries'

const headers = [
  { title: 'Название', key: 'name' },
  { title: 'Описание', key: 'description' },
  { title: 'Статус', key: 'status' },
  { title: 'Бюджет', key: 'budget' },
  { title: 'Начало', key: 'startDate' },
  { title: 'Окончание', key: 'endDate' },
  { title: 'Действия', key: 'actions', sortable: false },
]

const statusOptions = [
  { title: 'Планирование', value: 'PLANNING' },
  { title: 'В работе', value: 'IN_PROGRESS' },
  { title: 'Завершен', value: 'COMPLETED' },
  { title: 'Приостановлен', value: 'ON_HOLD' },
  { title: 'Отменен', value: 'CANCELLED' },
]

const projects = ref<any[]>([])
const loading = ref(true)
const showDialog = ref(false)
const editingProject = ref<any | null>(null)
const formRef = ref()
const formError = ref<string>('')

const filters = ref({
  status: null as string | null,
})

const form = ref({
  name: '',
  description: '',
  status: 'PLANNING',
  budget: 0,
  startDate: new Date().toISOString().split('T')[0],
  endDate: '',
})

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PLANNING: 'primary',
    IN_PROGRESS: 'success',
    COMPLETED: 'info',
    ON_HOLD: 'warning',
    CANCELLED: 'error',
  }
  return colors[status] || 'grey'
}

function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    PLANNING: 'Планирование',
    IN_PROGRESS: 'В работе',
    COMPLETED: 'Завершен',
    ON_HOLD: 'Приостановлен',
    CANCELLED: 'Отменен',
  }
  return texts[status] || status
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
  }).format(amount)
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('ru-RU')
}

function openCreateDialog() {
  editingProject.value = null
  form.value = {
    name: '',
    description: '',
    status: 'PLANNING',
    budget: 0,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
  }
  formError.value = ''
  showDialog.value = true
}

function editProject(project: any) {
  editingProject.value = project
  form.value = {
    name: project.name,
    description: project.description || '',
    status: project.status,
    budget: project.budget || 0,
    startDate: new Date(project.startDate).toISOString().split('T')[0],
    endDate: project.endDate
      ? new Date(project.endDate).toISOString().split('T')[0]
      : '',
  }
  formError.value = ''
  showDialog.value = true
}

async function deleteProject(project: any) {
  if (!confirm(`Удалить проект "${project.name}"?`)) return

  try {
    await apolloClient.mutate({
      mutation: DELETE_PROJECT,
      variables: { id: project.id },
      refetchQueries: [{ query: GET_PROJECTS, variables: filters.value }],
    })
    loadProjects()
  } catch (error: any) {
    const errorMsg =
      error.graphQLErrors?.[0]?.message ||
      error.message ||
      'Ошибка при удалении проекта'
    alert(errorMsg)
  }
}

async function saveProject() {
  try {
    formError.value = ''

    // Валидация формы
    const { valid } = await formRef.value.validate()
    if (!valid) {
      formError.value = 'Заполните все обязательные поля правильно'
      return
    }

    // Конвертируем даты в ISO-8601 формат
    const projectInput: any = {
      name: form.value.name.trim(),
      description: form.value.description.trim() || null,
      status: form.value.status,
      budget: form.value.budget || 0,
      startDate: new Date(
        form.value.startDate + 'T00:00:00.000Z',
      ).toISOString(),
    }

    if (form.value.endDate) {
      projectInput.endDate = new Date(
        form.value.endDate + 'T00:00:00.000Z',
      ).toISOString()
    }

    if (editingProject.value) {
      const { errors } = await apolloClient.mutate({
        mutation: UPDATE_PROJECT,
        variables: {
          id: editingProject.value.id,
          input: projectInput,
        },
        refetchQueries: [{ query: GET_PROJECTS, variables: filters.value }],
      })

      if (errors) {
        throw new Error(errors[0]?.message || 'Ошибка обновления')
      }
    } else {
      const { errors } = await apolloClient.mutate({
        mutation: CREATE_PROJECT,
        variables: { input: projectInput },
        refetchQueries: [{ query: GET_PROJECTS, variables: filters.value }],
      })

      if (errors) {
        throw new Error(errors[0]?.message || 'Ошибка создания')
      }
    }

    showDialog.value = false
    editingProject.value = null
    loadProjects()
  } catch (error: any) {
    const errorMsg =
      error.graphQLErrors?.[0]?.message ||
      error.message ||
      'Ошибка при сохранении проекта'
    formError.value = errorMsg
  }
}

async function loadProjects() {
  loading.value = true
  try {
    const { data } = await apolloClient.query({
      query: GET_PROJECTS,
      variables: filters.value,
      fetchPolicy: 'network-only',
    })

    if (data?.projects) {
      projects.value = data.projects
    } else {
      projects.value = []
    }
  } catch (error) {
    projects.value = []
  } finally {
    loading.value = false
  }
}

watch(
  filters,
  () => {
    loadProjects()
  },
  { deep: true },
)

onMounted(() => {
  loadProjects()
})
</script>
