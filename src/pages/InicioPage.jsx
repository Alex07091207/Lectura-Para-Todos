import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cargarResumen } from '../features/usuarios/usuariosSlice';

function InicioPage() {
  const dispatch = useDispatch();
  const { resumen } = useSelector((state) => state.usuarios);

  useEffect(() => {
    if (!resumen) {
      dispatch(cargarResumen());
    }
  }, [dispatch, resumen]);

  return (
    <section className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-900 rounded-2xl p-8 text-white shadow-md">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
          Portal de Consulta Pública
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold">
          Bienvenido a Lecturas para Todos
        </h1>
        <p className="mt-3 text-indigo-100 max-w-2xl">
          Visualiza en tiempo real el estado de los préstamos por usuario y
          explora el catálogo de libros filtrado por género literario, sin
          necesidad de iniciar sesión.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/usuarios"
            className="px-5 py-2.5 rounded-lg bg-amber-400 text-indigo-950 font-semibold hover:bg-amber-300 transition-colors"
          >
            Ver Usuarios y Préstamos
          </Link>
          <Link
            to="/libros"
            className="px-5 py-2.5 rounded-lg bg-white/15 text-white font-semibold hover:bg-white/25 transition-colors"
          >
            Explorar Libros por Género
          </Link>
        </div>
      </div>

      {resumen && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Libros en catálogo</p>
            <p className="mt-1 text-3xl font-bold text-indigo-700">
              {resumen.totalLibros}
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Usuarios registrados</p>
            <p className="mt-1 text-3xl font-bold text-indigo-700">
              {resumen.totalUsuarios}
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Préstamos activos</p>
            <p className="mt-1 text-3xl font-bold text-amber-600">
              {resumen.totalPrestamosActivos}
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Géneros literarios</p>
            <p className="mt-1 text-3xl font-bold text-emerald-600">
              {resumen.generos.length}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-sky-100 text-sky-800">
            API REST
          </span>
          <h2 className="mt-3 text-xl font-bold text-slate-800">
            Usuarios y Libros Prestados
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Consulta cada socio registrado junto con los títulos, autores, ISBN
            y fechas de préstamo y devolución de sus libros activos.
          </p>
          <Link
            to="/usuarios"
            className="inline-block mt-4 text-sm font-semibold text-indigo-700 hover:underline"
          >
            Ir a Usuarios y Préstamos →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-fuchsia-100 text-fuchsia-800">
            API GraphQL
          </span>
          <h2 className="mt-3 text-xl font-bold text-slate-800">
            Catálogo por Género Literario
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Filtra hasta 10 libros por género con conteo de copias disponibles y
            prestadas, además del detalle de los usuarios con copias activas.
          </p>
          <Link
            to="/libros"
            className="inline-block mt-4 text-sm font-semibold text-indigo-700 hover:underline"
          >
            Ir a Libros por Género →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default InicioPage;