function TarjetaUsuario({ usuario }) {
  return (
    <article
      data-testid={`usuario-card-${usuario.id}`}
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col"
    >
      <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">{usuario.nombre}</h2>
          <p className="text-sm text-slate-500">{usuario.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">
            {usuario.numeroSocio}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800">
            {usuario.librosPrestados.length} préstamo(s)
          </span>
        </div>
      </div>

      <div className="p-5 flex-1">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
          Libros solicitados en préstamo
        </h3>

        {usuario.librosPrestados.length === 0 ? (
          <p className="text-sm text-slate-500 italic">
            Sin préstamos activos registrados.
          </p>
        ) : (
          <ul className="space-y-3">
            {usuario.librosPrestados.map((prestamo) => (
              <li
                key={prestamo.prestamoId}
                className="p-3.5 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {prestamo.titulo}
                    </p>
                    <p className="text-sm text-slate-600">
                      Autor: {prestamo.autor}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      ISBN: {prestamo.isbn}
                    </p>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                    {prestamo.genero}
                  </span>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <p className="text-slate-600">
                    <span className="font-semibold text-slate-700">
                      Préstamo:
                    </span>{' '}
                    {prestamo.fechaPrestamo}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-semibold text-slate-700">
                      Devolución:
                    </span>{' '}
                    {prestamo.fechaDevolucion}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default TarjetaUsuario;