import { PaginationPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Paginación', { tags: ['@regression', '@components'] }, () => {
  const page = new PaginationPage();
  const { totalRows, perPage } = ui.pagination;
  const totalPages = Math.ceil(totalRows / perPage);

  beforeEach(() => {
    page.open();
  });

  it('muestra la tabla con encabezados ID y Nombre', () => {
    page.headers.then(($th) => {
      expect(Cypress._.map($th, 'innerText')).to.deep.equal(['ID', 'Nombre']);
    });
  });

  it(`contiene ${totalRows} registros en total con datos consistentes`, () => {
    page.rows.should('have.length', totalRows);
    page.rows.each(($row, index) => {
      const id = index + 1;
      expect($row.find('td').eq(0).text()).to.eq(String(id));
      expect($row.find('td').eq(1).text()).to.eq(`Usuario ${id}`);
    });
  });

  it(`renderiza ${totalPages} botones de página`, () => {
    page.pageButtons.should('have.length', totalPages);
  });

  it(`la página 1 muestra los primeros ${perPage} registros`, { tags: '@smoke' }, () => {
    page.shouldShowIds(1, perPage);
  });

  it('la página 2 muestra los registros restantes', { tags: '@smoke' }, () => {
    page.goToPage(2).shouldShowIds(perPage + 1, totalRows);
  });

  it('permite volver a la página 1', () => {
    page.goToPage(2).goToPage(1).shouldShowIds(1, perPage);
  });

  it('hacer clic en la página actual no altera los resultados', () => {
    page.goToPage(1).shouldShowIds(1, perPage);
  });

  it('indica visualmente la página activa', { tags: '@bug' }, () => {
    page.goToPage(2);
    page.pageButton(2).parent().should('have.class', 'active');
    page.pageButton(1).parent().should('not.have.class', 'active');
  });
});
