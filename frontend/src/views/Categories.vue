<template>
  <div>
    <v-row>
      <v-col cols="12" md="8">
        <h1 class="text-h4">Категории</h1>
      </v-col>
      <v-col cols="12" md="4" class="text-right">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="openCreateDialog"
        >
          Добавить категорию
        </v-btn>
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12" md="4">
        <v-select
          v-model="filters.type"
          :items="typeOptions"
          label="Тип"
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
            :items="categories"
            :loading="loading"
            no-data-text="Нет категорий"
          >
            <template #[`item.type`]="{ item }">
              <v-chip
                :color="item.type === 'INCOME' ? 'success' : 'error'"
                size="small"
              >
                {{ item.type === 'INCOME' ? 'Доход' : 'Расход' }}
              </v-chip>
            </template>
            <template #[`item.color`]="{ item }">
              <v-chip :color="item.color || 'grey'" size="small" variant="flat">
                {{ item.color || 'Нет цвета' }}
              </v-chip>
            </template>
            <template #[`item.icon`]="{ item }">
              <v-icon v-if="item.icon" :icon="item.icon" />
              <span v-else class="text-grey">—</span>
            </template>
            <template #[`item.actions`]="{ item }">
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                @click="editCategory(item)"
              />
              <v-btn
                icon="mdi-delete"
                size="small"
                variant="text"
                color="error"
                @click="deleteCategory(item)"
              />
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Dialog для создания/редактирования категории -->
    <v-dialog v-model="showDialog" max-width="700" scrollable>
      <v-card>
        <v-card-title
          >{{
            editingCategory ? 'Редактировать' : 'Создать'
          }}
          категорию</v-card-title
        >
        <v-card-text>
          <v-form ref="formRef">
            <v-text-field
              v-model="form.name"
              label="Название"
              variant="outlined"
              :rules="[
                (v) => !!v || 'Название обязательно',
                (v) => v?.length >= 2 || 'Минимум 2 символа',
                (v) => v?.length <= 50 || 'Максимум 50 символов',
              ]"
              required
            />

            <v-select
              v-model="form.type"
              :items="typeOptions"
              label="Тип"
              variant="outlined"
              class="mt-4"
              :rules="[(v) => !!v || 'Тип обязателен']"
              required
            />

            <div class="mt-4">
              <v-label>Цвет</v-label>
              <v-row class="mt-2">
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.color"
                    label="HEX код"
                    variant="outlined"
                    density="compact"
                    placeholder="#1976D2"
                    :rules="[
                      (v) => !!v || 'Цвет обязателен',
                      (v) => /^#[0-9A-F]{6}$/i.test(v) || 'Неверный формат цвета (пример: #1976D2)',
                    ]"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <input
                    type="color"
                    v-model="form.color"
                    style="
                      width: 100%;
                      height: 40px;
                      border: 1px solid #ccc;
                      border-radius: 4px;
                      cursor: pointer;
                    "
                  />
                </v-col>
              </v-row>

              <!-- Быстрый выбор цветов -->
              <div class="mt-2">
                <v-chip
                  v-for="color in predefinedColors"
                  :key="color.value"
                  :color="color.value"
                  size="small"
                  class="ma-1"
                  @click="form.color = color.value"
                  style="cursor: pointer"
                >
                  {{ color.label }}
                </v-chip>
              </div>
            </div>

            <div class="mt-4">
              <v-label>Иконка</v-label>
              <v-text-field
                v-model="form.icon"
                label="Название иконки"
                variant="outlined"
                density="compact"
                class="mt-2"
                placeholder="mdi-cash"
                prepend-inner-icon="mdi-magnify"
                :rules="[
                  (v) => !!v || 'Иконка обязательна',
                  (v) => v?.startsWith('mdi-') || 'Иконка должна начинаться с mdi-',
                ]"
              />

              <!-- Предпросмотр выбранной иконки -->
              <div v-if="form.icon" class="mt-2 text-center">
                <v-icon
                  :icon="form.icon"
                  size="48"
                  :color="form.color || 'primary'"
                />
                <div class="text-caption">Предпросмотр</div>
              </div>

              <!-- Популярные иконки -->
              <div class="mt-4">
                <div class="text-caption mb-2">
                  Популярные иконки (нажмите для выбора):
                </div>
                <div
                  style="
                    max-height: 200px;
                    overflow-y: auto;
                    border: 1px solid #e0e0e0;
                    border-radius: 4px;
                    padding: 8px;
                  "
                >
                  <v-chip
                    v-for="icon in popularIcons"
                    :key="icon.value"
                    size="small"
                    class="ma-1"
                    @click="form.icon = icon.value"
                    style="cursor: pointer"
                    :variant="form.icon === icon.value ? 'flat' : 'outlined'"
                    :color="form.icon === icon.value ? 'primary' : 'default'"
                  >
                    <v-icon :icon="icon.value" size="small" class="mr-1" />
                    {{ icon.label }}
                  </v-chip>
                </div>
              </div>
            </div>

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
          <v-btn color="primary" @click="saveCategory">Сохранить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { apolloClient } from '@/plugins/apollo'
import {
  GET_CATEGORIES,
  CREATE_CATEGORY,
  UPDATE_CATEGORY,
  DELETE_CATEGORY,
} from '@/graphql/queries/categories.queries'

const headers = [
  { title: 'Название', key: 'name' },
  { title: 'Тип', key: 'type' },
  { title: 'Цвет', key: 'color' },
  { title: 'Иконка', key: 'icon' },
  { title: 'Действия', key: 'actions', sortable: false },
]

const typeOptions = [
  { title: 'Доход', value: 'INCOME' },
  { title: 'Расход', value: 'EXPENSE' },
]

const categories = ref<any[]>([])
const loading = ref(true)
const showDialog = ref(false)
const editingCategory = ref<any | null>(null)
const formRef = ref()
const formError = ref<string>('')

const filters = ref({
  type: null as string | null,
})

const form = ref({
  name: '',
  type: 'EXPENSE',
  color: '#1976D2',
  icon: 'mdi-cash',
})

const predefinedColors = [
  { label: 'Синий', value: '#1976D2' },
  { label: 'Зеленый', value: '#4CAF50' },
  { label: 'Красный', value: '#F44336' },
  { label: 'Оранжевый', value: '#FF9800' },
  { label: 'Фиолетовый', value: '#9C27B0' },
  { label: 'Розовый', value: '#E91E63' },
  { label: 'Голубой', value: '#00BCD4' },
  { label: 'Желтый', value: '#FFC107' },
  { label: 'Серый', value: '#757575' },
]

const popularIcons = [
  // Деньги и финансы
  { label: 'Деньги', value: 'mdi-cash' },
  { label: 'Монеты', value: 'mdi-currency-usd' },
  { label: 'Банк', value: 'mdi-bank' },
  { label: 'Кредитка', value: 'mdi-credit-card' },
  { label: 'Кошелек', value: 'mdi-wallet' },

  // Работа и бизнес
  { label: 'Офис', value: 'mdi-office-building' },
  { label: 'Портфель', value: 'mdi-briefcase' },
  { label: 'Диаграмма', value: 'mdi-chart-line' },
  { label: 'Документ', value: 'mdi-file-document' },

  // Покупки и расходы
  { label: 'Корзина', value: 'mdi-cart' },
  { label: 'Магазин', value: 'mdi-store' },
  { label: 'Тег', value: 'mdi-tag' },

  // Транспорт
  { label: 'Машина', value: 'mdi-car' },
  { label: 'Бензин', value: 'mdi-gas-station' },
  { label: 'Автобус', value: 'mdi-bus' },

  // Еда и напитки
  { label: 'Еда', value: 'mdi-food' },
  { label: 'Кофе', value: 'mdi-coffee' },
  { label: 'Ресторан', value: 'mdi-silverware-fork-knife' },

  // Дом и быт
  { label: 'Дом', value: 'mdi-home' },
  { label: 'Коммуналка', value: 'mdi-lightning-bolt' },
  { label: 'Ремонт', value: 'mdi-hammer-wrench' },

  // Образование
  { label: 'Книга', value: 'mdi-book' },
  { label: 'Школа', value: 'mdi-school' },
  { label: 'Сертификат', value: 'mdi-certificate' },

  // Развлечения
  { label: 'Кино', value: 'mdi-movie' },
  { label: 'Музыка', value: 'mdi-music' },
  { label: 'Игры', value: 'mdi-gamepad-variant' },

  // Здоровье
  { label: 'Медицина', value: 'mdi-medical-bag' },
  { label: 'Спорт', value: 'mdi-run' },
  { label: 'Аптека', value: 'mdi-pill' },

  // Технологии
  { label: 'Компьютер', value: 'mdi-laptop' },
  { label: 'Телефон', value: 'mdi-cellphone' },
  { label: 'Интернет', value: 'mdi-wifi' },

  // Другое
  { label: 'Подарок', value: 'mdi-gift' },
  { label: 'Путешествие', value: 'mdi-airplane' },
  { label: 'Питомцы', value: 'mdi-paw' },
  { label: 'Звезда', value: 'mdi-star' },
]

function openCreateDialog() {
  editingCategory.value = null
  form.value = {
    name: '',
    type: 'EXPENSE',
    color: '#1976D2',
    icon: 'mdi-cash',
  }
  formError.value = ''
  showDialog.value = true
}

function editCategory(category: any) {
  editingCategory.value = category
  form.value = {
    name: category.name,
    type: category.type,
    color: category.color || '#1976D2',
    icon: category.icon || 'mdi-cash',
  }
  formError.value = ''
  showDialog.value = true
}

async function deleteCategory(category: any) {
  if (!confirm(`Удалить категорию "${category.name}"?`)) return

  try {
    await apolloClient.mutate({
      mutation: DELETE_CATEGORY,
      variables: { id: category.id },
      refetchQueries: [{ query: GET_CATEGORIES, variables: filters.value }],
    })
    loadCategories()
  } catch (error: any) {
    const errorMsg =
      error.graphQLErrors?.[0]?.message ||
      error.message ||
      'Ошибка при удалении категории'
    alert(errorMsg)
  }
}

async function saveCategory() {
  try {
    formError.value = ''

    // Валидация формы
    const { valid } = await formRef.value.validate()
    if (!valid) {
      formError.value = 'Заполните все обязательные поля правильно'
      return
    }

    const categoryInput = {
      name: form.value.name.trim(),
      type: form.value.type,
      color: form.value.color?.trim() || null,
      icon: form.value.icon?.trim() || null,
    }

    if (editingCategory.value) {
      const { errors } = await apolloClient.mutate({
        mutation: UPDATE_CATEGORY,
        variables: {
          id: editingCategory.value.id,
          input: categoryInput,
        },
        refetchQueries: [{ query: GET_CATEGORIES, variables: filters.value }],
      })

      if (errors) {
        throw new Error(errors[0]?.message || 'Ошибка обновления')
      }
    } else {
      const { errors } = await apolloClient.mutate({
        mutation: CREATE_CATEGORY,
        variables: { input: categoryInput },
        refetchQueries: [{ query: GET_CATEGORIES, variables: filters.value }],
      })

      if (errors) {
        throw new Error(errors[0]?.message || 'Ошибка создания')
      }
    }

    showDialog.value = false
    editingCategory.value = null
    loadCategories()
  } catch (error: any) {
    const errorMsg =
      error.graphQLErrors?.[0]?.message ||
      error.message ||
      'Ошибка при сохранении категории'
    formError.value = errorMsg
  }
}

async function loadCategories() {
  loading.value = true
  try {
    const { data } = await apolloClient.query({
      query: GET_CATEGORIES,
      variables: filters.value,
      fetchPolicy: 'network-only',
    })

    if (data?.categories) {
      categories.value = data.categories
    } else {
      categories.value = []
    }
  } catch (error) {
    categories.value = []
  } finally {
    loading.value = false
  }
}

watch(
  filters,
  () => {
    loadCategories()
  },
  { deep: true },
)

onMounted(() => {
  loadCategories()
})
</script>
