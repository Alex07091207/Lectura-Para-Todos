export const API_BASE_URL = 'http://localhost:4000';

// --- CONSUMO REST ---
export async function fetchUsuariosRest() {
  const response = await fetch(`${API_BASE_URL}/api/usuarios`);
  if (!response.ok) {
    throw new Error('Error al obtener la lista de usuarios y préstamos');
  }
  return response.json();
}

export async function fetchResumenRest() {
  const response = await fetch(`${API_BASE_URL}/api/resumen`);
  if (!response.ok) {
    throw new Error('Error al obtener el resumen de la biblioteca');
  }
  return response.json();
}

// --- CONSUMO GRAPHQL ---
async function executeGraphQL(query, variables = {}) {
  const response = await fetch(`${API_BASE_URL}/graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error('Error de conexión con el servidor GraphQL');
  }

  const result = await response.json();
  if (result.errors && result.errors.length > 0) {
    throw new Error(result.errors[0].message);
  }

  return result.data;
}

export async function fetchGenerosGraphQL() {
  const query = `
    query ObtenerGeneros {
      generos
    }
  `;
  const data = await executeGraphQL(query);
  return data.generos;
}

export async function fetchLibrosPorGeneroGraphQL(genero) {
  const query = `
    query LibrosPorGenero($genero: String!) {
      librosPorGenero(genero: $genero) {
        id
        titulo
        autor
        isbn
        genero
        copiasTotales
        copiasPrestadas
        copiasDisponibles
        usuariosConPrestamo {
          usuarioId
          nombre
          email
          fechaPrestamo
          fechaDevolucion
        }
      }
    }
  `;
  const data = await executeGraphQL(query, { genero });
  return data.librosPorGenero;
}