import { gql } from '@apollo/client';

export const GET_DETALLE = gql`
  query GetDetalleEntrenamiento($id: ID!) {
    detalle(id: $id) {
      id
      calorias
      nivel
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;
