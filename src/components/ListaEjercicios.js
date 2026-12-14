function ListaEjercicios({ ejercicios }) {
  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>Ejercicio</th>
          <th>Series</th>
          <th>Repeticiones</th>
        </tr>
      </thead>
      <tbody>
        {ejercicios.map((ejercicio) => (
          <tr key={ejercicio.nombre}>
            <td>{ejercicio.nombre}</td>
            <td>{ejercicio.series}</td>
            <td>{ejercicio.repeticiones}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ListaEjercicios;
