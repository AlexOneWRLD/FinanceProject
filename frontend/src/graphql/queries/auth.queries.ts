import { gql } from '@apollo/client/core'

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      access_token
      user {
        id
        email
        name
        role
      }
    }
  }
`

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      access_token
      user {
        id
        email
        name
        role
      }
    }
  }
`

export const ME = gql`
  query Me {
    me {
      id
      email
      name
      role
      createdAt
      updatedAt
    }
  }
`
