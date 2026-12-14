const CLAVE = 'cleverfit-plan';

export function leerPlan() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch (error) {
    return [];
  }
}

export function guardarPlan(plan) {
  localStorage.setItem(CLAVE, JSON.stringify(plan));
}
