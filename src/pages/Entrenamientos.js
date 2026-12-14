import { useEffect, useState } from 'react';
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento';
import FiltroCategoria from '../components/FiltroCategoria';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';

function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [categoria, setCategoria] = useState('Todas');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/entrenamientos')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los entrenamientos');
        }
        return respuesta.json();
      })
      .then((datos) => setEntrenamientos(datos))
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <Cargando />;
  if (error) return <MensajeError texto={error} />;

  const categorias = [...new Set(entrenamientos.map((e) => e.categoria))];
  const visibles = entrenamientos.filter(
    (e) => categoria === 'Todas' || e.categoria === categoria
  );

  return (
    <section>
      <h1>Entrenamientos disponibles</h1>
      <FiltroCategoria categorias={categorias} valor={categoria} onCambiar={setCategoria} />
      <div className="grilla">
        {visibles.map((entrenamiento) => (
          <TarjetaEntrenamiento key={entrenamiento.id} entrenamiento={entrenamiento} />
        ))}
      </div>
    </section>
  );
}

export default Entrenamientos;
