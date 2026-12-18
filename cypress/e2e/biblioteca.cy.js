describe('Biblioteca Lecturas para Todos - Pruebas E2E', () => {
  it('accede directo a la página principal sin login y muestra el resumen', () => {
    cy.visit('/');

    cy.contains('Lecturas para Todos').should('be.visible');
    cy.contains('Bienvenido a Lecturas para Todos').should('be.visible');
    cy.contains('Libros en catálogo').should('be.visible');
    cy.contains('23').should('be.visible');
    cy.contains('Préstamos activos').should('be.visible');
    cy.contains('12').should('be.visible');
  });

  it('navega a Usuarios y Préstamos y muestra los datos cargados vía REST', () => {
    cy.visit('/');
    cy.contains('a', 'Usuarios y Préstamos').click();

    cy.url().should('include', '/usuarios');
    cy.contains('h1', 'Usuarios y Libros Prestados').should('be.visible');
    cy.get('[data-testid^="usuario-card-"]').should('have.length', 6);

    cy.get('[data-testid="usuario-card-u1"]').within(() => {
      cy.contains('Camila Rojas').should('be.visible');
      cy.contains('Cien años de soledad').should('be.visible');
      cy.contains('Gabriel García Márquez').should('be.visible');
      cy.contains('978-0307474728').should('be.visible');
      cy.contains('2026-12-01').should('be.visible');
      cy.contains('2026-12-15').should('be.visible');
    });
  });

  it('navega a Libros por Género, respeta el máximo de 10 libros y filtra por género vía GraphQL', () => {
    cy.visit('/');
    cy.contains('a', 'Libros por Género').click();

    cy.url().should('include', '/libros');
    cy.contains('h1', 'Catálogo de Libros por Género').should('be.visible');

    // Ficción tiene 11 libros en base, debe mostrar exactamente 10
    cy.get('[data-testid^="libro-card-"]').should('have.length', 10);
    cy.get('[data-testid="contador-libros"]').should('contain', 'Mostrando 10 libro(s)');

    // Verificar copias y usuarios con copia prestada
    cy.get('[data-testid="libro-card-l1"]').within(() => {
      cy.contains('Cien años de soledad').should('be.visible');
      cy.contains('Disponibles').should('be.visible');
      cy.contains('Prestadas').should('be.visible');
      cy.contains('Camila Rojas').should('be.visible');
      cy.contains('Matías Fuentes').should('be.visible');
    });

    // Filtrar por Ciencia Ficción
    cy.contains('button', 'Ciencia Ficción').click();
    cy.get('[data-testid^="libro-card-"]').should('have.length', 4);
    cy.contains('Dune').should('be.visible');
    cy.contains('Fundación').should('be.visible');

    // Filtrar por Historia
    cy.contains('button', 'Historia').click();
    cy.get('[data-testid^="libro-card-"]').should('have.length', 4);
    cy.contains('Sapiens: De animales a dioses').should('be.visible');

    // Filtrar por Tecnología
    cy.contains('button', 'Tecnología').click();
    cy.get('[data-testid^="libro-card-"]').should('have.length', 4);
    cy.contains('Clean Code').should('be.visible');
  });

  it('redirige a inicio cuando se ingresa una ruta inexistente', () => {
    cy.visit('/ruta-que-no-existe');
    cy.url().should('eq', 'http://localhost:5173/');
    cy.contains('Bienvenido a Lecturas para Todos').should('be.visible');
  });
});