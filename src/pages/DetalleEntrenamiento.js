import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_DETALLE } from '../graphql/queries';
import ListaEjercicios from '../components/ListaEjercicios';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';

function DetalleEntrenamiento({ plan, onAgregar }) {
  const { id } = useParams();
  const [entrenamiento, setEntrenamiento] = useState(null);
  const [error, setError] = useState('');

  // Datos básicos por REST
  useEffect(() => {
    fetch(`/api/entrenamientos/${id}`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('Entrenamiento no encontrado');
        }
        return respuesta.json();
      })
      .then((datos) => setEntrenamiento(datos))
      .catch((e) => setError(e.message));
  }, [id]);

  // Detalle por GraphQL
  const detalle = useQuery(GET_DETALLE, { variables: { id } });

  if (error) return <MensajeError texto={error} />;
  if (!entrenamiento || detalle.loading) return <Cargando />;

  const enPlan = plan.some((item) => item.id === id);

  return (
    <section>
      <Link to="/">← Volver</Link>
      <h1>{entrenamiento.titulo}</h1>
      <p>
        {entrenamiento.categoria} · {entrenamiento.duracion} minutos
      </p>

      {detalle.error ? (
        <MensajeError texto="No se pudo cargar el detalle de los ejercicios" />
      ) : (
        <>
          <p>
            Nivel: {detalle.data.detalle.nivel} · Calorías quemadas:{' '}
            {detalle.data.detalle.calorias}
          </p>
          <ListaEjercicios ejercicios={detalle.data.detalle.ejercicios} />
        </>
      )}

      <button type="button" disabled={enPlan} onClick={() => onAgregar(entrenamiento)}>
        {enPlan ? 'Ya está en tu plan' : 'Agregar a mi plan'}
      </button>
    </section>
  );
}

export default DetalleEntrenamiento;
