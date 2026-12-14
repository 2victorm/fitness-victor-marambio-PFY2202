import { Link } from 'react-router-dom';

function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracion, categoria } = entrenamiento;

  return (
    <article className="tarjeta">
      <span className="etiqueta">{categoria}</span>
      <h2>{titulo}</h2>
      <p>{duracion} minutos</p>
      <Link className="boton" to={`/entrenamientos/${id}`}>
        Ver detalle
      </Link>
    </article>
  );
}

export default TarjetaEntrenamiento;
