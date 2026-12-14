// Antes de correr estas pruebas la aplicación debe estar abierta con: npm start

describe('Clever Fit', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it('1. lista los entrenamientos y filtra por categoría', () => {
    cy.visit('/');
    cy.get('article').should('have.length', 6);
    cy.get('select').select('Cardio');
    cy.get('article').should('have.length', 2);
  });

  it('2. abre el detalle de un entrenamiento', () => {
    cy.visit('/');
    cy.contains('article', 'Fuerza de piernas').contains('Ver detalle').click();
    cy.contains('h1', 'Fuerza de piernas').should('be.visible');
    cy.contains('Calorías quemadas: 320').should('be.visible');
    cy.contains('td', 'Sentadillas').should('be.visible');
  });

  it('3. agrega un entrenamiento al plan y lo marca como completado', () => {
    cy.visit('/#/entrenamientos/1');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('a', 'Mi plan (1)').click();
    cy.get('input[type="checkbox"]').check();
    cy.contains('Completados: 1 de 1').should('be.visible');
  });

  it('4. quita un entrenamiento del plan', () => {
    cy.visit('/#/entrenamientos/5');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('a', 'Mi plan (1)').click();
    cy.contains('button', 'Quitar').click();
    cy.contains('Todavía no agregas entrenamientos.').should('be.visible');
  });

  it('5. muestra un error si el entrenamiento no existe', () => {
    cy.visit('/#/entrenamientos/99');
    cy.get('[role="alert"]').should('contain', 'Entrenamiento no encontrado');
  });
});
