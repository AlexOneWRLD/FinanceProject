<template>
  <div>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-4">Дашборд</h1>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-card color="success" variant="tonal">
          <v-card-title>Доходы</v-card-title>
          <v-card-text>
            <div class="text-h4">
              {{ formatCurrency(summary?.totalIncome || 0) }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card color="error" variant="tonal">
          <v-card-title>Расходы</v-card-title>
          <v-card-text>
            <div class="text-h4">
              {{ formatCurrency(summary?.totalExpense || 0) }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card :color="balanceColor" variant="tonal">
          <v-card-title>Баланс</v-card-title>
          <v-card-text>
            <div class="text-h4">
              {{ formatCurrency(summary?.balance || 0) }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>Доходы и расходы по месяцам</v-card-title>
          <v-card-text>
            <Line
              v-if="chartData.labels.length"
              :data="chartData"
              :options="chartOptions"
            />
            <div v-else class="text-center py-8 text-grey">
              Нет данных для отображения
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>Расходы по категориям</v-card-title>
          <v-card-text>
            <Doughnut
              v-if="categoryChartData.labels.length"
              :data="categoryChartData"
              :options="doughnutOptions"
            />
            <div v-else class="text-center py-8 text-grey">
              Нет данных для отображения
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>Последние транзакции</v-card-title>
          <v-card-text>
            <v-data-table
              :headers="transactionHeaders"
              :items="recentTransactions"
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
                {{ formatCurrency(item.amount) }}
              </template>
              <template #[`item.date`]="{ item }">
                {{ formatDate(item.date) }}
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { apolloClient } from '@/plugins/apollo'
import {
  GET_TRANSACTIONS,
  GET_TRANSACTION_SUMMARY,
} from '@/graphql/queries/transactions.queries'
import type { Transaction, TransactionSummary } from '@/types/transaction'
import { Line, Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
)

const transactionHeaders = [
  { title: 'Тип', key: 'type' },
  { title: 'Сумма', key: 'amount' },
  { title: 'Описание', key: 'description' },
  { title: 'Категория', key: 'category.name' },
  { title: 'Дата', key: 'date' },
]

const recentTransactions = ref<Transaction[]>([])
const summary = ref<TransactionSummary | null>(null)
const loading = ref(true)

const chartData = ref<any>({
  labels: [],
  datasets: [],
})

const categoryChartData = ref<any>({
  labels: [],
  datasets: [],
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: true,
      position: 'top' as const,
    },
    title: {
      display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value: any) => {
          return new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB',
            minimumFractionDigits: 0,
          }).format(value)
        },
      },
    },
  },
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: true,
      position: 'right' as const,
    },
    tooltip: {
      callbacks: {
        label: (context: any) => {
          const label = context.label || ''
          const value = context.parsed || 0
          const total = context.dataset.data.reduce(
            (a: number, b: number) => a + b,
            0,
          )
          const percentage = ((value / total) * 100).toFixed(1)
          return `${label}: ${formatCurrency(value)} (${percentage}%)`
        },
      },
    },
  },
}

const balanceColor = computed(() => {
  if (!summary.value) return 'info'
  return summary.value.balance >= 0 ? 'success' : 'error'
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

function prepareChartData(transactions: Transaction[]) {
  // Группируем транзакции по месяцам
  const monthlyData: Record<string, { income: number; expense: number }> = {}

  transactions.forEach((transaction) => {
    const date = new Date(transaction.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { income: 0, expense: 0 }
    }

    if (transaction.type === 'INCOME') {
      monthlyData[monthKey].income += transaction.amount
    } else {
      monthlyData[monthKey].expense += transaction.amount
    }
  })

  // Сортируем по дате
  const sortedMonths = Object.keys(monthlyData).sort()

  // Форматируем для графика
  chartData.value = {
    labels: sortedMonths.map((month) => {
      const [year, monthNum] = month.split('-')
      const date = new Date(parseInt(year), parseInt(monthNum) - 1)
      return date.toLocaleDateString('ru-RU', {
        month: 'short',
        year: 'numeric',
      })
    }),
    datasets: [
      {
        label: 'Доходы',
        data: sortedMonths.map((month) => monthlyData[month].income),
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.3,
      },
      {
        label: 'Расходы',
        data: sortedMonths.map((month) => monthlyData[month].expense),
        borderColor: '#F44336',
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        tension: 0.3,
      },
    ],
  }
}

function prepareCategoryChartData(transactions: Transaction[]) {
  // Группируем расходы по категориям
  const categoryData: Record<string, number> = {}
  const categoryColors: Record<string, string> = {}

  transactions
    .filter((t) => t.type === 'EXPENSE')
    .forEach((transaction) => {
      const categoryName = transaction.category.name
      const categoryColor = transaction.category.color || '#757575'

      if (!categoryData[categoryName]) {
        categoryData[categoryName] = 0
        categoryColors[categoryName] = categoryColor
      }

      categoryData[categoryName] += transaction.amount
    })

  // Сортируем по сумме (топ-10)
  const sortedCategories = Object.entries(categoryData)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)

  categoryChartData.value = {
    labels: sortedCategories.map(([name]) => name),
    datasets: [
      {
        data: sortedCategories.map(([, amount]) => amount),
        backgroundColor: sortedCategories.map(([name]) => categoryColors[name]),
        borderWidth: 1,
        borderColor: '#fff',
      },
    ],
  }
}

onMounted(async () => {
  loading.value = true

  try {
    const transactionsResult = await apolloClient.query({
      query: GET_TRANSACTIONS,
      fetchPolicy: 'network-only',
    })

    if (transactionsResult.data?.transactions) {
      const allTransactions = transactionsResult.data.transactions
      recentTransactions.value = allTransactions.slice(0, 10)

      prepareChartData(allTransactions)
      prepareCategoryChartData(allTransactions)
    }

    const summaryResult = await apolloClient.query({
      query: GET_TRANSACTION_SUMMARY,
      fetchPolicy: 'network-only',
    })

    if (summaryResult.data?.transactionSummary) {
      summary.value = summaryResult.data.transactionSummary
    }

    loading.value = false
  } catch (error) {
    loading.value = false
  }
})
</script>
