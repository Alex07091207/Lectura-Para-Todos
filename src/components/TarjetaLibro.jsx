function TarjetaLibro({ libro }) {
  return (
    <article
      data-testid={`libro-card-${libro.id}`}
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between gap-4"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
            {libro.genero}
          </span>
          <span className="text-xs text-slate-500">
            Total: {libro.copiasTotales} copias
          </span>
        </div>

        <h2 className="mt-3 text-lg font-bold text-slate-800">
          {libro.titulo}
        </h2>
        <p className="text-sm text-slate-600 mt-0.5">Autor: {libro.autor}</p>
        <p className="text-xs text-slate-500 mt-1">ISBN: {libro.isbn}</p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-center">
            <p className="text-xs font-medium text-emerald-700">Disponibles</p>
            <p className="text-xl font-bold text-emerald-800">
              {libro.copiasDisponibles}
            </p>
          </div>
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 text-center">
            <p className="text-xs font-medium text-amber-700">Prestadas</p>
            <p className="text-xl font-bold text-amber-800">
              {libro.copiasPrestadas}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-200">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Usuarios con copia prestada
        </h3>

        {libro.usuariosConPrestamo.length === 0 ? (
          <p className="text-xs text-slate-500 italic">
            Todas las copias están disponibles en biblioteca.
          </p>
        ) : (
          <ul className="space-y-2">
            {libro.usuariosConPrestamo.map((usuario) => (
              <li
                key={`${libro.id}-${usuario.usuarioId}`}
                className="text-xs bg-slate-50 rounded-md p-2 border border-slate-200"
              >
                <p className="font-semibold text-slate-800">{usuario.nombre}</p>
                <p className="text-slate-500">{usuario.email}</p>
                <p className="text-slate-600 mt-1">
                  Devolución: {usuario.fechaDevolucion}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default TarjetaLibro;