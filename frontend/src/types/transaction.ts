export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
}

export interface Category {
  id: string
  name: string
  type: TransactionType
  parentId?: string
  color?: string
  icon?: string
}

export interface Project {
  id: string
  name: string
  description?: string
}

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  description?: string
  date: string
  category: Category
  project?: Project
  tags?: string
  createdAt: string
  updatedAt: string
}

export interface TransactionSummary {
  totalIncome: number
  totalExpense: number
  balance: number
}
