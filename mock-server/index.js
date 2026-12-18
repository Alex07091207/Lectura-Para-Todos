import express from 'express';
import cors from 'cors';
import { buildSchema, graphql } from 'graphql';
import {
  getGenerosDisponibles,
  getLibrosConEstado,
  getUsuariosConPrestamos,
  librosBase,
  prestamosBase,
  usuariosBase,
} from './data.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// --- ENDPOINTS REST ---
app.get('/api/usuarios', (_req, res) => {
  res.json(getUsuariosConPrestamos());
});

app.get('/api/resumen', (_req, res) => {
  res.json({
    totalLibros: librosBase.length,
    totalUsuarios: usuariosBase.length,
    totalPrestamosActivos: prestamosBase.length,
    generos: getGenerosDisponibles(),
  });
});

// --- ESQUEMA Y ENDPOINT GRAPHQL ---
const schema = buildSchema(`
  type UsuarioPrestamo {
    usuarioId: ID!
    nombre: String!
    email: String!
    fechaPrestamo: String!
    fechaDevolucion: String!
  }

  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    copiasTotales: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    usuariosConPrestamo: [UsuarioPrestamo!]!
  }

  type Query {
    generos: [String!]!
    librosPorGenero(genero: String!): [Libro!]!
    todosLosLibros: [Libro!]!
  }
`);

const rootValue = {
  generos: () => getGenerosDisponibles(),
  librosPorGenero: ({ genero }) => getLibrosConEstado(genero),
  todosLosLibros: () => getLibrosConEstado(),
};

app.post('/graphql', async (req, res) => {
  const { query, variables } = req.body;

  if (!query) {
    return res.status(400).json({ errors: [{ message: 'Falta la consulta GraphQL' }] });
  }

  const result = await graphql({
    schema,
    source: query,
    rootValue,
    variableValues: variables,
  });

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Backend mock activo en http://localhost:${PORT}`);
  console.log(`  REST:    http://localhost:${PORT}/api/usuarios`);
  console.log(`  GraphQL: http://localhost:${PORT}/graphql`);
});