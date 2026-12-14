import { Link } from 'react-router-dom';

function MiPlan({ plan, onAlternar, onQuitar }) {
  const completados = plan.filter((item) => item.completado).length;

  if (plan.length === 0) {
    return (
      <section>
        <h1>Mi plan</h1>
        <p>Todavía no agregas entrenamientos.</p>
        <Link to="/">Ver entrenamientos</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Mi plan</h1>
      <p>Completados: {completados} de {plan.length}</p>
      <ul className="plan">
        {plan.map((item) => (
          <li key={item.id}>
            <label className={item.completado ? 'hecho' : ''}>
              <input
                type="checkbox"
                checked={item.completado}
                onChange={() => onAlternar(item.id)}
              />
              {item.titulo} ({item.duracion} min)
            </label>
            <button type="button" onClick={() => onQuitar(item.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MiPlan;
