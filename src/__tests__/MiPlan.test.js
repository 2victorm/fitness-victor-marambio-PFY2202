import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { guardarPlan, leerPlan } from '../almacenamiento';
import { renderApp } from '../test-utils/renderApp';

const planGuardado = [
  { id: '1', titulo: 'Trote suave', duracion: 30, categoria: 'Cardio', completado: false },
  { id: '3', titulo: 'Fuerza de piernas', duracion: 45, categoria: 'Fuerza', completado: false },
];

describe('Mi plan', () => {
  it('muestra un aviso cuando está vacío', () => {
    renderApp('/mi-plan');

    expect(screen.getByText('Todavía no agregas entrenamientos.')).toBeInTheDocument();
  });

  it('permite marcar un entrenamiento como completado', async () => {
    const user = userEvent.setup();
    guardarPlan(planGuardado);
    renderApp('/mi-plan');

    await user.click(screen.getByRole('checkbox', { name: /trote suave/i }));

    expect(screen.getByText('Completados: 1 de 2')).toBeInTheDocument();
    expect(leerPlan()[0].completado).toBe(true);
  });

  it('permite quitar un entrenamiento', async () => {
    const user = userEvent.setup();
    guardarPlan(planGuardado);
    renderApp('/mi-plan');

    await user.click(screen.getAllByRole('button', { name: 'Quitar' })[0]);

    expect(screen.queryByText(/trote suave/i)).not.toBeInTheDocument();
    expect(screen.getByText('Completados: 0 de 1')).toBeInTheDocument();
  });

  it('parte vacío si lo guardado está dañado', () => {
    localStorage.setItem('cleverfit-plan', 'esto no es JSON');

    expect(leerPlan()).toEqual([]);
  });
});
