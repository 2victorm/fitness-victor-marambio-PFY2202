import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils/renderApp';

describe('Detalle de un entrenamiento (REST y GraphQL)', () => {
  it('muestra los ejercicios, repeticiones y calorías', async () => {
    renderApp('/entrenamientos/3');

    expect(await screen.findByRole('heading', { name: 'Fuerza de piernas' })).toBeInTheDocument();
    expect(screen.getByText(/calorías quemadas: 320/i)).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Sentadillas' })).toBeInTheDocument();
  });

  it('se puede abrir desde el listado', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Trote suave');

    await user.click(screen.getAllByRole('link', { name: 'Ver detalle' })[0]);

    expect(await screen.findByRole('heading', { name: 'Trote suave' })).toBeInTheDocument();
  });

  it('agrega el entrenamiento al plan una sola vez', async () => {
    const user = userEvent.setup();
    renderApp('/entrenamientos/1');

    await user.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }));

    expect(screen.getByRole('button', { name: 'Ya está en tu plan' })).toBeDisabled();
    expect(screen.getByRole('link', { name: 'Mi plan (1)' })).toBeInTheDocument();
  });

  it('avisa si el entrenamiento no existe', async () => {
    renderApp('/entrenamientos/99');

    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado');
  });

  it('avisa si falla la consulta GraphQL', async () => {
    server.use(
      graphql.query('GetDetalleEntrenamiento', () =>
        HttpResponse.json({ errors: [{ message: 'Error del servidor' }] })
      )
    );
    renderApp('/entrenamientos/1');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo cargar el detalle de los ejercicios'
    );
  });
});
