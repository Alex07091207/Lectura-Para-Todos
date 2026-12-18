import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TarjetaUsuario from '../components/TarjetaUsuario';
import TarjetaLibro from '../components/TarjetaLibro';

describe('Componentes de interfaz', () => {
  test('Navbar muestra el nombre de la biblioteca y enlaces de navegación', () => {
    render(
      <MemoryRouter initialEntries={['/usuarios']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('Lecturas para Todos')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Usuarios y Préstamos' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Libros por Género' })).toBeInTheDocument();
  });

  test('TarjetaUsuario muestra libros prestados y caso sin préstamos', () => {
    const usuarioConPrestamo = {
      id: 'u1',
      nombre: 'Camila Rojas',
      email: 'camila@correo.cl',
      numeroSocio: 'SOC-101',
      librosPrestados: [
        {
          prestamoId: 'p1',
          titulo: 'Cien años de soledad',
          autor: 'Gabriel García Márquez',
          isbn: '978-0307474728',
          genero: 'Ficción',
          fechaPrestamo: '2026-12-01',
          fechaDevolucion: '2026-12-15',
        },
      ],
    };

    const { rerender } = render(<TarjetaUsuario usuario={usuarioConPrestamo} />);
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText(/978-0307474728/)).toBeInTheDocument();

    rerender(
      <TarjetaUsuario
        usuario={{ ...usuarioConPrestamo, id: 'u2', librosPrestados: [] }}
      />
    );
    expect(screen.getByText(/Sin préstamos activos registrados/i)).toBeInTheDocument();
  });

  test('TarjetaLibro muestra copias y usuarios con copia prestada o estado disponible', () => {
    const libroConPrestamo = {
      id: 'l1',
      titulo: 'Dune',
      autor: 'Frank Herbert',
      isbn: '978-0441172719',
      genero: 'Ciencia Ficción',
      copiasTotales: 4,
      copiasDisponibles: 3,
      copiasPrestadas: 1,
      usuariosConPrestamo: [
        {
          usuarioId: 'u1',
          nombre: 'Camila Rojas',
          email: 'camila@correo.cl',
          fechaDevolucion: '2026-12-19',
        },
      ],
    };

    const { rerender } = render(<TarjetaLibro libro={libroConPrestamo} />);
    expect(screen.getByText('Dune')).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();

    rerender(
      <TarjetaLibro
        libro={{
          ...libroConPrestamo,
          copiasDisponibles: 4,
          copiasPrestadas: 0,
          usuariosConPrestamo: [],
        }}
      />
    );
    expect(
      screen.getByText(/Todas las copias están disponibles en biblioteca/i)
    ).toBeInTheDocument();
  });
});