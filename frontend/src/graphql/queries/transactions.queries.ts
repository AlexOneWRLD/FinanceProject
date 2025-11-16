import { gql } from '@apollo/client/core'

export const GET_TRANSACTIONS = gql`
  query GetTransactions(
    $type: TransactionType
    $categoryId: ID
    $projectId: ID
    $startDate: DateTime
    $endDate: DateTime
  ) {
    transactions(
      type: $type
      categoryId: $categoryId
      projectId: $projectId
      startDate: $startDate
      endDate: $endDate
    ) {
      id
      type
      amount
      description
      date
      tags
      category {
        id
        name
        color
        icon
      }
      project {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`

export const GET_TRANSACTION = gql`
  query GetTransaction($id: ID!) {
    transaction(id: $id) {
      id
      type
      amount
      description
      date
      tags
      category {
        id
        name
        color
        icon
      }
      project {
        id
        name
        description
      }
      createdAt
      updatedAt
    }
  }
`

export const GET_TRANSACTION_SUMMARY = gql`
  query GetTransactionSummary($startDate: DateTime, $endDate: DateTime) {
    transactionSummary(startDate: $startDate, endDate: $endDate) {
      totalIncome
      totalExpense
      balance
    }
  }
`

export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction($input: CreateTransactionInput!) {
    createTransaction(input: $input) {
      id
      type
      amount
      description
      date
      category {
        id
        name
      }
      project {
        id
        name
      }
      createdAt
    }
  }
`

export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction($id: ID!, $input: UpdateTransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      id
      type
      amount
      description
      date
      category {
        id
        name
      }
      project {
        id
        name
      }
      updatedAt
    }
  }
`

export const DELETE_TRANSACTION = gql`
  mutation DeleteTransaction($id: ID!) {
    removeTransaction(id: $id) {
      id
    }
  }
`
