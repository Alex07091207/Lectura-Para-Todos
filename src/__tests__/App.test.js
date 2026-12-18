import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { crearStore } from '../app/store';
import App from '../App';

function renderApp(initialRoute = '/', preloadedState) {
  const store = crearStore(preloadedState);
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
}

describe('Páginas y navegación en App', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('InicioPage carga y muestra el resumen de la biblioteca', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        totalLibros: 23,
        totalUsuarios: 6,
        totalPrestamosActivos: 12,
        generos: ['Ficción', 'Historia'],
      }),
    });

    renderApp('/');
    expect(screen.getByText('Bienvenido a Lecturas para Todos')).toBeInTheDocument();
    expect(await screen.findByText('23')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
  });

  test('UsuariosPage muestra usuarios cargados desde REST y maneja error', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          id: 'u1',
          nombre: 'Camila Rojas',
          email: 'camila@correo.cl',
          numeroSocio: 'SOC-101',
          librosPrestados: [],
        },
      ],
    });

    renderApp('/usuarios');
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();

    global.fetch.mockResolvedValueOnce({ ok: false });
    renderApp('/usuarios');
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /No se pudieron cargar los usuarios/i
    );
  });

  test('LibrosPage carga géneros, filtra por género y muestra alerta ante error', async () => {
    const user = userEvent.setup();

    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: { generos: ['Ficción', 'Historia'] } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: {
            librosPorGenero: [
              {
                id: 'l1',
                titulo: 'Cien años de soledad',
                autor: 'Gabriel García Márquez',
                isbn: '978-0307474728',
                genero: 'Ficción',
                copiasTotales: 5,
                copiasDisponibles: 3,
                copiasPrestadas: 2,
                usuariosConPrestamo: [],
              },
            ],
          },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: {
            librosPorGenero: [
              {
                id: 'l16',
                titulo: 'Sapiens',
                autor: 'Yuval Noah Harari',
                isbn: '978-8499926223',
                genero: 'Historia',
                copiasTotales: 5,
                copiasDisponibles: 4,
                copiasPrestadas: 1,
                usuariosConPrestamo: [],
              },
            ],
          },
        }),
      });

    renderApp('/libros');
    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument();

    const botonHistoria = await screen.findByRole('button', { name: 'Historia' });
    await user.click(botonHistoria);

    await waitFor(() => {
      expect(screen.getByText('Sapiens')).toBeInTheDocument();
    });

    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: { generos: ['Ficción'] } }),
      })
      .mockResolvedValueOnce({ ok: false });

    renderApp('/libros');
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /No se pudieron cargar los libros/i
    );
  });
});