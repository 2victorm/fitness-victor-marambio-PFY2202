import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import App from '../App';
import crearCliente from '../apollo';

// Muestra la aplicación completa partiendo en la ruta indicada
export function renderApp(ruta = '/') {
  return render(
    <ApolloProvider client={crearCliente()}>
      <MemoryRouter
        initialEntries={[ruta]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <App />
      </MemoryRouter>
    </ApolloProvider>
  );
}
