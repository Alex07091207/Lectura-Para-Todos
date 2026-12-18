import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  cargarGeneros,
  cargarLibrosPorGenero,
  seleccionarGenero,
} from '../features/libros/librosSlice';
import TarjetaLibro from '../components/TarjetaLibro';

function LibrosPage() {
  const dispatch = useDispatch();
  const { generos, generoSeleccionado, lista, estado, error } = useSelector(
    (state) => state.libros
  );

  useEffect(() => {
    if (generos.length === 0) {
      dispatch(cargarGeneros());
    }
  }, [dispatch, generos.length]);

  useEffect(() => {
    dispatch(cargarLibrosPorGenero(generoSeleccionado));
  }, [dispatch, generoSeleccionado]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Catálogo de Libros por Género
          </h1>
          <p className="text-slate-600 mt-1">
            Filtra por género literario para ver disponibilidad y préstamos
            activos (obtenido vía GraphQL).
          </p>
        </div>
        <span
          data-testid="contador-libros"
          className="text-sm font-medium text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full self-start sm:self-auto"
        >
          Mostrando {lista.length} libro(s) — máx. 10 por género
        </span>
      </div>

      <div
        role="group"
        aria-label="Filtrar por género literario"
        className="flex flex-wrap gap-2 bg-white p-4 rounded-xl shadow-sm border border-slate-200"
      >
        {generos.map((genero) => {
          const activo = genero === generoSeleccionado;
          return (
            <button
              key={genero}
              type="button"
              aria-pressed={activo}
              onClick={() => dispatch(seleccionarGenero(genero))}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activo
                  ? 'bg-indigo-700 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {genero}
            </button>
          );
        })}
      </div>

      {estado === 'loading' && (
        <p className="text-slate-600 bg-white p-6 rounded-xl border border-slate-200">
          Cargando libros de {generoSeleccionado}...
        </p>
      )}

      {estado === 'failed' && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl"
        >
          No se pudieron cargar los libros: {error}
        </div>
      )}

      {estado === 'succeeded' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lista.map((libro) => (
            <TarjetaLibro key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </section>
  );
}

export default LibrosPage;