import { screen } from '@testing-library/react';
import { renderApp } from '../test-utils/renderApp';

describe('Rutas', () => {
  it('muestra la página 404 en una ruta que no existe', () => {
    renderApp('/no-existe');

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });
});
