function FiltroCategoria({ categorias, valor, onCambiar }) {
  return (
    <label className="filtro">
      Categoría:{' '}
      <select value={valor} onChange={(e) => onCambiar(e.target.value)}>
        <option value="Todas">Todas</option>
        {categorias.map((categoria) => (
          <option key={categoria} value={categoria}>{categoria}</option>
        ))}
      </select>
    </label>
  );
}

export default FiltroCategoria;
