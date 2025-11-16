import { gql } from '@apollo/client/core'

export const GET_PROJECTS = gql`
  query GetProjects($status: ProjectStatus) {
    projects(status: $status) {
      id
      name
      description
      status
      startDate
      endDate
      budget
      createdAt
      updatedAt
    }
  }
`

export const GET_PROJECT = gql`
  query GetProject($id: ID!) {
    project(id: $id) {
      id
      name
      description
      status
      startDate
      endDate
      budget
      transactions {
        id
        type
        amount
        description
        date
        category {
          id
          name
        }
      }
      createdAt
      updatedAt
    }
  }
`

export const CREATE_PROJECT = gql`
  mutation CreateProject($input: CreateProjectInput!) {
    createProject(input: $input) {
      id
      name
      description
      status
      startDate
      endDate
      budget
      createdAt
    }
  }
`

export const UPDATE_PROJECT = gql`
  mutation UpdateProject($id: ID!, $input: UpdateProjectInput!) {
    updateProject(id: $id, input: $input) {
      id
      name
      description
      status
      startDate
      endDate
      budget
      updatedAt
    }
  }
`

export const DELETE_PROJECT = gql`
  mutation DeleteProject($id: ID!) {
    removeProject(id: $id) {
      id
    }
  }
`
