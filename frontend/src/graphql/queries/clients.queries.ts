import { gql } from '@apollo/client'

export const GET_CLIENTS = gql`
  query GetClients($type: ClientType) {
    clients(type: $type) {
      id
      name
      email
      phone
      type
      createdAt
      updatedAt
    }
  }
`

export const GET_CLIENT = gql`
  query GetClient($id: String!) {
    client(id: $id) {
      id
      name
      email
      phone
      type
      createdAt
      updatedAt
    }
  }
`

export const CREATE_CLIENT = gql`
  mutation CreateClient($createClientInput: CreateClientInput!) {
    createClient(createClientInput: $createClientInput) {
      id
      name
      email
      phone
      type
      createdAt
      updatedAt
    }
  }
`

export const UPDATE_CLIENT = gql`
  mutation UpdateClient($id: String!, $updateClientInput: UpdateClientInput!) {
    updateClient(id: $id, updateClientInput: $updateClientInput) {
      id
      name
      email
      phone
      type
      createdAt
      updatedAt
    }
  }
`

export const DELETE_CLIENT = gql`
  mutation DeleteClient($id: String!) {
    removeClient(id: $id) {
      id
    }
  }
`
