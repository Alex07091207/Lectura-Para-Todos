import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-700 text-white shadow-sm'
        : 'text-indigo-100 hover:bg-indigo-800 hover:text-white'
    }`;

  return (
    <header className="bg-indigo-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg bg-amber-400 text-indigo-950 flex items-center justify-center font-bold text-lg shadow"
            aria-hidden="true"
          >
            LT
          </div>
          <div>
            <p className="text-lg font-bold leading-tight">
              Lecturas para Todos
            </p>
            <p className="text-xs text-indigo-200">
              Sistema de consulta de préstamos y catálogo
            </p>
          </div>
        </div>

        <nav aria-label="Navegación principal" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
          <NavLink to="/usuarios" className={linkClass}>
            Usuarios y Préstamos
          </NavLink>
          <NavLink to="/libros" className={linkClass}>
            Libros por Género
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;