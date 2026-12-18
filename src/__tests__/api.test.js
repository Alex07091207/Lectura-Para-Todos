import {
  fetchGenerosGraphQL,
  fetchLibrosPorGeneroGraphQL,
  fetchResumenRest,
  fetchUsuariosRest,
} from '../services/api';

describe('Servicios API (REST y GraphQL)', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('fetchUsuariosRest devuelve usuarios cuando la respuesta es exitosa', async () => {
    const mockUsuarios = [{ id: 'u1', nombre: 'Camila Rojas', librosPrestados: [] }];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsuarios,
    });

    const resultado = await fetchUsuariosRest();
    expect(resultado).toEqual(mockUsuarios);
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:4000/api/usuarios');
  });

  test('fetchUsuariosRest lanza error si la respuesta HTTP falla', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false });
    await expect(fetchUsuariosRest()).rejects.toThrow(
      'Error al obtener la lista de usuarios y préstamos'
    );
  });

  test('fetchResumenRest devuelve métricas de la biblioteca', async () => {
    const mockResumen = { totalLibros: 23, totalUsuarios: 6, totalPrestamosActivos: 12, generos: ['Ficción'] };
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResumen,
    });

    const resultado = await fetchResumenRest();
    expect(resultado).toEqual(mockResumen);
  });

  test('fetchResumenRest lanza error si falla la petición', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false });
    await expect(fetchResumenRest()).rejects.toThrow(
      'Error al obtener el resumen de la biblioteca'
    );
  });

  test('fetchGenerosGraphQL consulta géneros por GraphQL', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { generos: ['Ficción', 'Historia'] } }),
    });

    const generos = await fetchGenerosGraphQL();
    expect(generos).toEqual(['Ficción', 'Historia']);
  });

  test('fetchLibrosPorGeneroGraphQL obtiene libros filtrados', async () => {
    const mockLibros = [{ id: 'l1', titulo: 'Dune', genero: 'Ciencia Ficción' }];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { librosPorGenero: mockLibros } }),
    });

    const libros = await fetchLibrosPorGeneroGraphQL('Ciencia Ficción');
    expect(libros).toEqual(mockLibros);
  });

  test('executeGraphQL lanza error cuando el servidor responde con error HTTP o errores GraphQL', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false });
    await expect(fetchGenerosGraphQL()).rejects.toThrow(
      'Error de conexión con el servidor GraphQL'
    );

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ errors: [{ message: 'Consulta inválida' }] }),
    });
    await expect(fetchLibrosPorGeneroGraphQL('Ficción')).rejects.toThrow(
      'Consulta inválida'
    );
  });
});