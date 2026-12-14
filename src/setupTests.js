import '@testing-library/jest-dom';
import { server } from './mocks/server';

// MSW responde las llamadas REST y GraphQL durante las pruebas
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
});

afterAll(() => server.close());
