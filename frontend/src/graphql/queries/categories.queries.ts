import { gql } from '@apollo/client/core'

export const GET_CATEGORIES = gql`
  query GetCategories($type: TransactionType) {
    categories(type: $type) {
      id
      name
      type
      parentId
      color
      icon
      parent {
        id
        name
      }
      children {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`

export const GET_CATEGORY = gql`
  query GetCategory($id: ID!) {
    category(id: $id) {
      id
      name
      type
      parentId
      color
      icon
      parent {
        id
        name
      }
      children {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`

export const CREATE_CATEGORY = gql`
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      id
      name
      type
      color
      icon
      createdAt
    }
  }
`

export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
    updateCategory(id: $id, input: $input) {
      id
      name
      type
      color
      icon
      updatedAt
    }
  }
`

export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: ID!) {
    removeCategory(id: $id) {
      id
    }
  }
`
