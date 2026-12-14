import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import App from './App';
import crearCliente from './apollo';
import './index.css';

// Se inicia el backend mock y después se muestra la aplicación
async function iniciar() {
  const { worker } = await import('./mocks/browser');
  await worker.start({
    onUnhandledRequest: 'bypass',
    // Ruta relativa para que también funcione en GitHub Pages
    serviceWorker: { url: `${process.env.PUBLIC_URL}/mockServiceWorker.js` },
  });

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <ApolloProvider client={crearCliente()}>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </HashRouter>
      </ApolloProvider>
    </React.StrictMode>
  );
}

iniciar();
