import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PiePagina from './components/PiePagina';
import Entrenamientos from './pages/Entrenamientos';
import DetalleEntrenamiento from './pages/DetalleEntrenamiento';
import MiPlan from './pages/MiPlan';
import NoEncontrada from './pages/NoEncontrada';
import { leerPlan, guardarPlan } from './almacenamiento';
import './App.css';

function App() {
  const [plan, setPlan] = useState(leerPlan);

  // Cada vez que cambia el plan se guarda en el navegador
  useEffect(() => {
    guardarPlan(plan);
  }, [plan]);

  const agregar = (entrenamiento) => {
    if (!plan.some((item) => item.id === entrenamiento.id)) {
      setPlan([...plan, { ...entrenamiento, completado: false }]);
    }
  };

  const alternarCompletado = (id) => {
    setPlan(
      plan.map((item) =>
        item.id === id ? { ...item, completado: !item.completado } : item
      )
    );
  };

  const quitar = (id) => {
    setPlan(plan.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar cantidad={plan.length} />
      <main className="contenido">
        <Routes>
          <Route path="/" element={<Entrenamientos />} />
          <Route
            path="/entrenamientos/:id"
            element={<DetalleEntrenamiento plan={plan} onAgregar={agregar} />}
          />
          <Route
            path="/mi-plan"
            element={
              <MiPlan plan={plan} onAlternar={alternarCompletado} onQuitar={quitar} />
            }
          />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </>
  );
}

export default App;
