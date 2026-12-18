import { crearStore } from '../app/store';
import { cargarResumen, cargarUsuarios } from '../features/usuarios/usuariosSlice';
import {
  cargarGeneros,
  cargarLibrosPorGenero,
  seleccionarGenero,
} from '../features/libros/librosSlice';

describe('Redux Store y Slices', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('usuariosSlice carga usuarios y resumen correctamente', async () => {
    const store = crearStore();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 'u1', nombre: 'Camila Rojas', librosPrestados: [] }],
    });
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe('succeeded');
    expect(store.getState().usuarios.lista).toHaveLength(1);

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ totalLibros: 23, totalUsuarios: 6, totalPrestamosActivos: 12, generos: ['Ficción'] }),
    });
    await store.dispatch(cargarResumen());
    expect(store.getState().usuarios.resumen.totalLibros).toBe(23);
  });

  test('usuariosSlice maneja estado de error cuando REST falla', async () => {
    const store = crearStore();
    global.fetch.mockResolvedValueOnce({ ok: false });

    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe('failed');
    expect(store.getState().usuarios.error).toContain('Error al obtener');
  });

  test('librosSlice cambia género, carga géneros y carga libros por GraphQL', async () => {
    const store = crearStore();

    store.dispatch(seleccionarGenero('Historia'));
    expect(store.getState().libros.generoSeleccionado).toBe('Historia');

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { generos: ['Ficción', 'Historia'] } }),
    });
    await store.dispatch(cargarGeneros());
    expect(store.getState().libros.generos).toEqual(['Ficción', 'Historia']);

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { librosPorGenero: [{ id: 'l16', titulo: 'Sapiens' }] } }),
    });
    await store.dispatch(cargarLibrosPorGenero('Historia'));
    expect(store.getState().libros.estado).toBe('succeeded');
    expect(store.getState().libros.lista[0].titulo).toBe('Sapiens');
  });

  test('librosSlice maneja error cuando GraphQL falla', async () => {
    const store = crearStore();
    global.fetch.mockResolvedValueOnce({ ok: false });

    await store.dispatch(cargarLibrosPorGenero('Ficción'));
    expect(store.getState().libros.estado).toBe('failed');
    expect(store.getState().libros.error).toContain('GraphQL');
  });
});