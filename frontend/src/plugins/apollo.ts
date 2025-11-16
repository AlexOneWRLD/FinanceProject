import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  from,
} from '@apollo/client/core'
import { setContext } from '@apollo/client/link/context'
import { onError } from '@apollo/client/link/error'
import { DefaultApolloClient } from '@vue/apollo-composable'

const httpLink = createHttpLink({
  uri: import.meta.env.VITE_API_URL || 'http://localhost:3000/graphql',
})

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('token')
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  }
})

const errorLink = onError(({ graphQLErrors, networkError }) => {
  // Обработка ошибок GraphQL и сети
  if (graphQLErrors || networkError) {
    // В продакшене можно отправлять в систему логирования
  }
})

const cache = new InMemoryCache()

export const apolloClient = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache,
})

export default {
  install(app: any) {
    app.provide(DefaultApolloClient, apolloClient)
  },
}
