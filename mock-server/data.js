export const usuariosBase = [
  { id: 'u1', nombre: 'Camila Rojas', email: 'camila.rojas@correo.cl', numeroSocio: 'SOC-101' },
  { id: 'u2', nombre: 'Matías Fuentes', email: 'matias.fuentes@correo.cl', numeroSocio: 'SOC-102' },
  { id: 'u3', nombre: 'Valentina Soto', email: 'valentina.soto@correo.cl', numeroSocio: 'SOC-103' },
  { id: 'u4', nombre: 'Diego Morales', email: 'diego.morales@correo.cl', numeroSocio: 'SOC-104' },
  { id: 'u5', nombre: 'Francisca Herrera', email: 'francisca.herrera@correo.cl', numeroSocio: 'SOC-105' },
  { id: 'u6', nombre: 'Sebastián Vargas', email: 'sebastian.vargas@correo.cl', numeroSocio: 'SOC-106' },
];

export const librosBase = [
  // Ficción (11 libros para demostrar el límite máximo de 10 por género)
  { id: 'l1', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-0307474728', genero: 'Ficción', copiasTotales: 5 },
  { id: 'l2', titulo: 'La casa de los espíritus', autor: 'Isabel Allende', isbn: '978-0525433477', genero: 'Ficción', copiasTotales: 4 },
  { id: 'l3', titulo: 'Rayuela', autor: 'Julio Cortázar', isbn: '978-8420471891', genero: 'Ficción', copiasTotales: 3 },
  { id: 'l4', titulo: 'Pedro Páramo', autor: 'Juan Rulfo', isbn: '978-8437604183', genero: 'Ficción', copiasTotales: 4 },
  { id: 'l5', titulo: 'Ficciones', autor: 'Jorge Luis Borges', isbn: '978-0802130303', genero: 'Ficción', copiasTotales: 3 },
  { id: 'l6', titulo: 'El túnel', autor: 'Ernesto Sabato', isbn: '978-8432217074', genero: 'Ficción', copiasTotales: 4 },
  { id: 'l7', titulo: 'Los detectives salvajes', autor: 'Roberto Bolaño', isbn: '978-8433966636', genero: 'Ficción', copiasTotales: 3 },
  { id: 'l8', titulo: 'La ciudad y los perros', autor: 'Mario Vargas Llosa', isbn: '978-8420471839', genero: 'Ficción', copiasTotales: 4 },
  { id: 'l9', titulo: 'Como agua para chocolate', autor: 'Laura Esquivel', isbn: '978-0385721233', genero: 'Ficción', copiasTotales: 5 },
  { id: 'l10', titulo: 'El coronel no tiene quien le escriba', autor: 'Gabriel García Márquez', isbn: '978-0307475442', genero: 'Ficción', copiasTotales: 3 },
  { id: 'l11', titulo: 'Sub Terra', autor: 'Baldomero Lillo', isbn: '978-9561221451', genero: 'Ficción', copiasTotales: 4 },

  // Ciencia Ficción
  { id: 'l12', titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-0441172719', genero: 'Ciencia Ficción', copiasTotales: 4 },
  { id: 'l13', titulo: 'Fundación', autor: 'Isaac Asimov', isbn: '978-0553293357', genero: 'Ciencia Ficción', copiasTotales: 3 },
  { id: 'l14', titulo: 'Neuromante', autor: 'William Gibson', isbn: '978-0441569595', genero: 'Ciencia Ficción', copiasTotales: 3 },
  { id: 'l15', titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', isbn: '978-1451673319', genero: 'Ciencia Ficción', copiasTotales: 5 },

  // Historia
  { id: 'l16', titulo: 'Sapiens: De animales a dioses', autor: 'Yuval Noah Harari', isbn: '978-8499926223', genero: 'Historia', copiasTotales: 5 },
  { id: 'l17', titulo: 'Historia mínima de Chile', autor: 'Rafael Sagredo', isbn: '978-6074626667', genero: 'Historia', copiasTotales: 4 },
  { id: 'l18', titulo: 'Armas, gérmenes y acero', autor: 'Jared Diamond', isbn: '978-8499929903', genero: 'Historia', copiasTotales: 3 },
  { id: 'l19', titulo: 'Breve historia del mundo', autor: 'Ernst H. Gombrich', isbn: '978-8499420066', genero: 'Historia', copiasTotales: 3 },

  // Tecnología
  { id: 'l20', titulo: 'Clean Code', autor: 'Robert C. Martin', isbn: '978-0132350884', genero: 'Tecnología', copiasTotales: 4 },
  { id: 'l21', titulo: 'The Pragmatic Programmer', autor: 'Andrew Hunt y David Thomas', isbn: '978-0135957059', genero: 'Tecnología', copiasTotales: 3 },
  { id: 'l22', titulo: 'Eloquent JavaScript', autor: 'Marijn Haverbeke', isbn: '978-1718504103', genero: 'Tecnología', copiasTotales: 5 },
  { id: 'l23', titulo: 'Designing Data-Intensive Applications', autor: 'Martin Kleppmann', isbn: '978-1449373320', genero: 'Tecnología', copiasTotales: 2 },
];

export const prestamosBase = [
  { id: 'p1', usuarioId: 'u1', libroId: 'l1', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15' },
  { id: 'p2', usuarioId: 'u1', libroId: 'l12', fechaPrestamo: '2026-12-05', fechaDevolucion: '2026-12-19' },
  { id: 'p3', usuarioId: 'u2', libroId: 'l1', fechaPrestamo: '2026-12-03', fechaDevolucion: '2026-12-17' },
  { id: 'p4', usuarioId: 'u2', libroId: 'l20', fechaPrestamo: '2026-12-06', fechaDevolucion: '2026-12-20' },
  { id: 'p5', usuarioId: 'u3', libroId: 'l2', fechaPrestamo: '2026-12-02', fechaDevolucion: '2026-12-16' },
  { id: 'p6', usuarioId: 'u3', libroId: 'l16', fechaPrestamo: '2026-12-08', fechaDevolucion: '2026-12-22' },
  { id: 'p7', usuarioId: 'u4', libroId: 'l2', fechaPrestamo: '2026-12-04', fechaDevolucion: '2026-12-18' },
  { id: 'p8', usuarioId: 'u4', libroId: 'l13', fechaPrestamo: '2026-12-09', fechaDevolucion: '2026-12-23' },
  { id: 'p9', usuarioId: 'u5', libroId: 'l3', fechaPrestamo: '2026-12-07', fechaDevolucion: '2026-12-21' },
  { id: 'p10', usuarioId: 'u5', libroId: 'l21', fechaPrestamo: '2026-12-10', fechaDevolucion: '2026-12-24' },
  { id: 'p11', usuarioId: 'u6', libroId: 'l12', fechaPrestamo: '2026-12-11', fechaDevolucion: '2026-12-25' },
  { id: 'p12', usuarioId: 'u6', libroId: 'l20', fechaPrestamo: '2026-12-12', fechaDevolucion: '2026-12-26' },
];

export function getUsuariosConPrestamos() {
  return usuariosBase.map((usuario) => {
    const prestamos = prestamosBase
      .filter((p) => p.usuarioId === usuario.id)
      .map((p) => {
        const libro = librosBase.find((l) => l.id === p.libroId);
        return {
          prestamoId: p.id,
          libroId: libro.id,
          titulo: libro.titulo,
          autor: libro.autor,
          isbn: libro.isbn,
          genero: libro.genero,
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucion,
        };
      });

    return {
      ...usuario,
      librosPrestados: prestamos,
    };
  });
}

export function getGenerosDisponibles() {
  return [...new Set(librosBase.map((l) => l.genero))];
}

export function getLibrosConEstado(genero = null) {
  const filtrados = genero
    ? librosBase.filter((l) => l.genero === genero).slice(0, 10)
    : librosBase;

  return filtrados.map((libro) => {
    const usuariosConPrestamo = prestamosBase
      .filter((p) => p.libroId === libro.id)
      .map((p) => {
        const usuario = usuariosBase.find((u) => u.id === p.usuarioId);
        return {
          usuarioId: usuario.id,
          nombre: usuario.nombre,
          email: usuario.email,
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucion,
        };
      });

    const copiasPrestadas = usuariosConPrestamo.length;
    const copiasDisponibles = Math.max(0, libro.copiasTotales - copiasPrestadas);

    return {
      ...libro,
      copiasPrestadas,
      copiasDisponibles,
      usuariosConPrestamo,
    };
  });
}