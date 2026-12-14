import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils/renderApp';

describe('Listado de entrenamientos (REST)', () => {
  it('muestra los entrenamientos que entrega la API', async () => {
    renderApp();

    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
    expect(await screen.findByText('Trote suave')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(6);
  });

  it('filtra por categoría', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Trote suave');

    await user.selectOptions(screen.getByLabelText(/categoría/i), 'Fuerza');

    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.queryByText('Trote suave')).not.toBeInTheDocument();
  });

  it('muestra un mensaje cuando la API falla', async () => {
    server.use(
      http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 }))
    );
    renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los entrenamientos'
    );
  });
});
