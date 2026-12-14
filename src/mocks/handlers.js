import { http, graphql, HttpResponse } from 'msw';
import { entrenamientos, detalles } from './data';

export const handlers = [
  // API REST: lista de entrenamientos
  http.get('/api/entrenamientos', () => {
    return HttpResponse.json(entrenamientos);
  }),

  // API REST: un entrenamiento
  http.get('/api/entrenamientos/:id', ({ params }) => {
    const encontrado = entrenamientos.find((e) => e.id === params.id);
    if (!encontrado) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json(encontrado);
  }),

  // API GraphQL: ejercicios, repeticiones y calorías
  graphql.query('GetDetalleEntrenamiento', ({ variables }) => {
    const detalle = detalles[variables.id];
    if (!detalle) {
      return HttpResponse.json({
        errors: [{ message: 'No hay detalle para este entrenamiento' }],
      });
    }
    return HttpResponse.json({
      data: {
        detalle: { __typename: 'Detalle', id: variables.id, ...detalle },
      },
    });
  }),
];
