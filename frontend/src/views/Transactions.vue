<template>
  <div>
    <v-row>
      <v-col cols="12" md="8">
        <h1 class="text-h4">Транзакции</h1>
      </v-col>
      <v-col cols="12" md="4" class="text-right">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="showDialog = true"
        >
          Добавить транзакцию
        </v-btn>
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12" md="3">
        <v-select
          v-model="filters.type"
          :items="typeOptions"
          label="Тип"
          clearable
          variant="outlined"
          density="compact"
        />
      </v-col>
      <v-col cols="12" md="3">
        <v-select
          v-model="filters.categoryId"
          :items="categories"
          item-title="name"
          item-value="id"
          label="Категория"
          clearable
          variant="outlined"
          density="compact"
        />
      </v-col>
      <v-col cols="12" md="3">
        <v-text-field
          v-model="filters.startDate"
          label="Дата от"
          type="date"
          variant="outlined"
          density="compact"
        />
      </v-col>
      <v-col cols="12" md="3">
        <v-text-field
          v-model="filters.endDate"
          label="Дата до"
          type="date"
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
            :items="transactions"
            :loading="loading"
            no-data-text="Нет транзакций"
          >
            <template #[`item.type`]="{ item }">
              <v-chip
                :color="item.type === 'INCOME' ? 'success' : 'error'"
                size="small"
              >
                {{ item.type === 'INCOME' ? 'Доход' : 'Расход' }}
              </v-chip>
            </template>
            <template #[`item.amount`]="{ item }">
              <strong
                :class="item.type === 'INCOME' ? 'text-success' : 'text-error'"
              >
                {{ item.type === 'INCOME' ? '+' : '-'
                }}{{ formatCurrency(item.amount) }}
              </strong>
            </template>
            <template #[`item.category`]="{ item }">
              <v-chip
                :color="item.category.color || 'primary'"
                size="small"
                variant="flat"
              >
                {{ item.category.name }}
              </v-chip>
            </template>
            <template #[`item.date`]="{ item }">
              {{ formatDate(item.date) }}
            </template>
            <template #[`item.actions`]="{ item }">
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                @click="editTransaction(item)"
              />
              <v-btn
                icon="mdi-delete"
                size="small"
                variant="text"
                color="error"
                @click="deleteTransaction(item)"
              />
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Dialog для создания/редактирования транзакции -->
    <v-dialog v-model="showDialog" max-width="600">
      <v-card>
        <v-card-title
          >{{
            editingTransaction ? 'Редактировать' : 'Создать'
          }}
          транзакцию</v-card-title
        >
        <v-card-text>
          <v-form ref="formRef">
            <v-select
              v-model="form.type"
              :items="typeOptions"
              label="Тип"
              variant="outlined"
              :rules="[(v) => !!v || 'Тип обязателен']"
              required
            />
            <v-text-field
              v-model.number="form.amount"
              label="Сумма"
              type="number"
              variant="outlined"
              prepend-inner-icon="mdi-currency-rub"
              class="mt-4"
              :rules="[
                (v) => !!v || 'Сумма обязательна',
                (v) => v > 0 || 'Сумма должна быть больше 0',
                (v) => v <= 999999999 || 'Сумма слишком большая',
              ]"
              required
            />
            <v-textarea
              v-model="form.description"
              label="Описание"
              variant="outlined"
              class="mt-4"
              :rules="[
                (v) => !v || v.length <= 500 || 'Максимум 500 символов',
              ]"
            />
            <v-select
              v-model="form.categoryId"
              :items="categories"
              item-title="name"
              item-value="id"
              label="Категория"
              variant="outlined"
              class="mt-4"
              :rules="[(v) => !!v || 'Категория обязательна']"
              required
            />
            <v-text-field
              v-model="form.date"
              label="Дата"
              type="date"
              variant="outlined"
              class="mt-4"
              :rules="[(v) => !!v || 'Дата обязательна']"
              required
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
          <v-btn color="primary" @click="saveTransaction">Сохранить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { apolloClient } from '@/plugins/apollo'
import {
  GET_TRANSACTIONS,
  CREATE_TRANSACTION,
  UPDATE_TRANSACTION,
  DELETE_TRANSACTION,
} from '@/graphql/queries/transactions.queries'
import { GET_CATEGORIES } from '@/graphql/queries/categories.queries'
import type { Transaction } from '@/types/transaction'

const headers = [
  { title: 'Тип', key: 'type' },
  { title: 'Сумма', key: 'amount' },
  { title: 'Описание', key: 'description' },
  { title: 'Категория', key: 'category' },
  { title: 'Дата', key: 'date' },
  { title: 'Действия', key: 'actions', sortable: false },
]

const typeOptions = [
  { title: 'Доход', value: 'INCOME' },
  { title: 'Расход', value: 'EXPENSE' },
]

const transactions = ref<Transaction[]>([])
const categories = ref<any[]>([])
const loading = ref(true)
const showDialog = ref(false)
const editingTransaction = ref<Transaction | null>(null)
const formRef = ref()
const formError = ref<string>('')

const filters = ref({
  type: null as string | null,
  categoryId: null as string | null,
  startDate: null as string | null,
  endDate: null as string | null,
})

const form = ref({
  type: 'EXPENSE',
  amount: 0,
  description: '',
  categoryId: '',
  date: new Date().toISOString().split('T')[0],
})

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
  }).format(amount)
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('ru-RU')
}

function editTransaction(transaction: Transaction) {
  editingTransaction.value = transaction
  form.value = {
    type: transaction.type,
    amount: transaction.amount,
    description: transaction.description || '',
    categoryId: transaction.category.id,
    date: new Date(transaction.date).toISOString().split('T')[0],
  }
  showDialog.value = true
}

async function deleteTransaction(transaction: Transaction) {
  if (!confirm('Удалить транзакцию?')) return

  try {
    await apolloClient.mutate({
      mutation: DELETE_TRANSACTION,
      variables: { id: transaction.id },
      refetchQueries: [{ query: GET_TRANSACTIONS, variables: filters.value }],
    })
    loadTransactions()
  } catch (error) {
    alert('Ошибка при удалении транзакции')
  }
}

async function saveTransaction() {
  try {
    formError.value = ''

    // Валидация формы
    const { valid } = await formRef.value.validate()
    if (!valid) {
      formError.value = 'Заполните все обязательные поля правильно'
      return
    }

    const transactionInput = {
      ...form.value,
      date: new Date(form.value.date + 'T00:00:00.000Z').toISOString(),
    }

    if (editingTransaction.value) {
      const { errors } = await apolloClient.mutate({
        mutation: UPDATE_TRANSACTION,
        variables: {
          id: editingTransaction.value.id,
          input: transactionInput,
        },
        refetchQueries: [{ query: GET_TRANSACTIONS, variables: filters.value }],
      })

      if (errors) {
        throw new Error(errors[0]?.message || 'Ошибка обновления')
      }
    } else {
      const { errors } = await apolloClient.mutate({
        mutation: CREATE_TRANSACTION,
        variables: { input: transactionInput },
        refetchQueries: [{ query: GET_TRANSACTIONS, variables: filters.value }],
      })

      if (errors) {
        throw new Error(errors[0]?.message || 'Ошибка создания')
      }
    }

    showDialog.value = false
    editingTransaction.value = null
    form.value = {
      type: 'EXPENSE',
      amount: 0,
      description: '',
      categoryId: '',
      date: new Date().toISOString().split('T')[0],
    }
    loadTransactions()
  } catch (error: any) {
    const errorMsg =
      error.graphQLErrors?.[0]?.message ||
      error.message ||
      'Ошибка при сохранении транзакции'
    alert(errorMsg)
  }
}

async function loadTransactions() {
  loading.value = true
  try {
    const { data } = await apolloClient.query({
      query: GET_TRANSACTIONS,
      variables: filters.value,
      fetchPolicy: 'network-only',
    })

    if (data?.transactions) {
      transactions.value = data.transactions
    } else {
      transactions.value = []
    }
  } catch (error) {
    transactions.value = []
  } finally {
    loading.value = false
  }
}

async function loadCategories(type?: string | null) {
  try {
    const variables: any = {}
    if (type) variables.type = type

    const { data } = await apolloClient.query({
      query: GET_CATEGORIES,
      variables,
      fetchPolicy: 'network-only',
    })

    if (data?.categories) {
      categories.value = data.categories
    } else {
      categories.value = []
    }
  } catch (error) {
    categories.value = []
  }
}

watch(
  () => form.value.type,
  (newType) => {
    // подгружаем категории под выбранный тип в форме
    loadCategories(newType)
    // сбрасываем выбранную категорию только если НЕ редактируем
    if (!editingTransaction.value) {
      form.value.categoryId = ''
    }
  },
)

watch(
  () => filters.value.type,
  (newType) => {
    // при фильтрации по типу также подгружаем категории этого типа
    loadCategories(newType)
    filters.value.categoryId = null
  },
)

watch(
  filters,
  () => {
    loadTransactions()
  },
  { deep: true },
)

onMounted(() => {
  loadTransactions()
  loadCategories() // загрузим все категории по умолчанию
})
</script>
