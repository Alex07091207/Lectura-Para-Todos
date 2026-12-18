import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cargarUsuarios } from '../features/usuarios/usuariosSlice';
import TarjetaUsuario from '../components/TarjetaUsuario';

function UsuariosPage() {
  const dispatch = useDispatch();
  const { lista, estado, error } = useSelector((state) => state.usuarios);

  useEffect(() => {
    if (estado === 'idle') {
      dispatch(cargarUsuarios());
    }
  }, [dispatch, estado]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Usuarios y Libros Prestados
          </h1>
          <p className="text-slate-600 mt-1">
            Listado de usuarios con sus préstamos vigentes (obtenido vía REST).
          </p>
        </div>
        <span className="text-sm font-medium text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full self-start sm:self-auto">
          {lista.length} usuarios registrados
        </span>
      </div>

      {estado === 'loading' && (
        <p className="text-slate-600 bg-white p-6 rounded-xl border border-slate-200">
          Cargando usuarios y préstamos...
        </p>
      )}

      {estado === 'failed' && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl"
        >
          No se pudieron cargar los usuarios: {error}
        </div>
      )}

      {estado === 'succeeded' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {lista.map((usuario) => (
            <TarjetaUsuario key={usuario.id} usuario={usuario} />
          ))}
        </div>
      )}
    </section>
  );
}

export default UsuariosPage;