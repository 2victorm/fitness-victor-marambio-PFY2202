# Clever Fit – Seguimiento de entrenamientos

Aplicación web en React para revisar entrenamientos, ver su detalle y armar un plan personal marcando los completados.

Desarrollo Frontend II (PFY2202) – Semana 8 – Víctor Marambio

**Sitio publicado:** https://2victorm.github.io/fitness-victor-marambio-PFY2202/

## Funcionalidades

- Listado de entrenamientos con título, duración y categoría, con filtro por categoría (API REST mock).
- Detalle con nivel, calorías y ejercicios con series y repeticiones (API GraphQL mock).
- Mi plan: agregar, marcar como completado y quitar entrenamientos. Se guarda en el navegador (`localStorage`).
- Mensajes de carga, de error y página 404.

## Tecnologías

React 18 (create-react-app), React Router 6, Apollo Client 3, MSW 2, Jest, React Testing Library, Cypress, ESLint y CSS.

## Cómo ejecutar

Requiere Node.js 18 o superior.

```bash
npm install
npm start
```

La aplicación queda en http://localhost:3000.

## Publicación en GitHub Pages

```bash
npm run deploy
```

## Linting

```bash
npm run lint
```

La configuración está en `eslintConfig` del `package.json`: extiende `react-app` y `react-app/jest`, y agrega reglas sobre `===`, `const`, punto y coma y comillas simples. `.vscode/settings.json` aplica las correcciones automáticas al guardar.

## Pruebas unitarias e integradas

```bash
npm run coverage
```

13 pruebas con Jest y React Testing Library. MSW simula las llamadas REST y GraphQL.

| Archivo | Qué prueba |
|---|---|
| `Entrenamientos.test.js` | Listado, filtro y error de la API REST |
| `DetalleEntrenamiento.test.js` | Detalle, navegación, agregar al plan y errores |
| `MiPlan.test.js` | Plan vacío, completar, quitar y datos dañados |
| `Rutas.test.js` | Página 404 |

| Cobertura | Stmts | Branch | Funcs | Lines |
|---|---|---|---|---|
| Total | 98.98% | 97.05% | 97.95% | 100% |

Se excluyen `index.js` y `mocks/browser.js` (solo arrancan la aplicación en el navegador) y `test-utils` (apoyo para las pruebas). El reporte en HTML queda en `coverage/lcov-report/index.html`.

## Pruebas E2E

Con la aplicación abierta (`npm start`), en otra terminal:

```bash
npm run cy:open   # con interfaz
npm run cy:run    # en la terminal
```

Están en `cypress/e2e/flujos.cy.js`:

1. Lista los entrenamientos y filtra por categoría.
2. Abre el detalle de un entrenamiento.
3. Agrega un entrenamiento al plan y lo marca como completado.
4. Quita un entrenamiento del plan.
5. Muestra un error si el entrenamiento no existe.

## Estructura

```
src/
  components/   componentes reutilizables
  pages/        una por ruta
  graphql/      consulta GraphQL
  mocks/        datos y respuestas de MSW
  __tests__/    pruebas
  test-utils/   apoyo para las pruebas
cypress/e2e/    pruebas E2E
```
