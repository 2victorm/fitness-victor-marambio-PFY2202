import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export default function crearCliente() {
  return new ApolloClient({
    link: new HttpLink({
      uri: '/graphql',
      fetch: (...args) => window.fetch(...args),
    }),
    cache: new InMemoryCache(),
  });
}
