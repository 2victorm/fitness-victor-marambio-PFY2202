export const entrenamientos = [
  { id: '1', titulo: 'Trote suave', duracion: 30, categoria: 'Cardio' },
  { id: '2', titulo: 'Intervalos en bicicleta', duracion: 25, categoria: 'Cardio' },
  { id: '3', titulo: 'Fuerza de piernas', duracion: 45, categoria: 'Fuerza' },
  { id: '4', titulo: 'Pecho y brazos', duracion: 40, categoria: 'Fuerza' },
  { id: '5', titulo: 'Yoga para empezar', duracion: 35, categoria: 'Flexibilidad' },
  { id: '6', titulo: 'Estiramiento de espalda', duracion: 20, categoria: 'Flexibilidad' },
];

const ejercicio = (nombre, series, repeticiones) => ({
  __typename: 'Ejercicio',
  nombre,
  series,
  repeticiones,
});

export const detalles = {
  1: {
    calorias: 250,
    nivel: 'Principiante',
    ejercicios: [
      ejercicio('Caminata de calentamiento', 1, '5 minutos'),
      ejercicio('Trote continuo', 1, '20 minutos'),
      ejercicio('Caminata final', 1, '5 minutos'),
    ],
  },
  2: {
    calorias: 300,
    nivel: 'Intermedio',
    ejercicios: [
      ejercicio('Pedaleo suave', 1, '5 minutos'),
      ejercicio('Sprint en bicicleta', 8, '30 segundos'),
      ejercicio('Pedaleo de recuperación', 8, '90 segundos'),
    ],
  },
  3: {
    calorias: 320,
    nivel: 'Intermedio',
    ejercicios: [
      ejercicio('Sentadillas', 4, '12'),
      ejercicio('Zancadas', 3, '10 por pierna'),
      ejercicio('Puente de glúteos', 3, '15'),
    ],
  },
  4: {
    calorias: 280,
    nivel: 'Intermedio',
    ejercicios: [
      ejercicio('Flexiones de brazos', 4, '10'),
      ejercicio('Press con mancuernas', 3, '12'),
      ejercicio('Curl de bíceps', 3, '12'),
    ],
  },
  5: {
    calorias: 150,
    nivel: 'Principiante',
    ejercicios: [
      ejercicio('Saludo al sol', 3, '5'),
      ejercicio('Postura del guerrero', 2, '30 segundos por lado'),
      ejercicio('Postura del niño', 1, '2 minutos'),
    ],
  },
  6: {
    calorias: 80,
    nivel: 'Principiante',
    ejercicios: [
      ejercicio('Gato y vaca', 3, '10'),
      ejercicio('Torsión acostado', 2, '30 segundos por lado'),
      ejercicio('Rodillas al pecho', 2, '30 segundos'),
    ],
  },
};
