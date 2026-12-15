import { PaginationPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Pagination', { tags: ['@regression', '@components'] }, () => {
  const page = new PaginationPage();
  const { totalRows, perPage } = ui.pagination;
  const totalPages = Math.ceil(totalRows / perPage);

  beforeEach(() => {
    page.open();
  });

  it('renders the table with ID and Nombre headers', () => {
    page.headers.then(($th) => {
      expect(Cypress._.map($th, 'innerText')).to.deep.equal(['ID', 'Nombre']);
    });
  });

  it(`contains ${totalRows} consistent rows in total`, () => {
    page.rows.should('have.length', totalRows);
    page.rows.each(($row, index) => {
      const id = index + 1;
      expect($row.find('td').eq(0).text()).to.eq(String(id));
      expect($row.find('td').eq(1).text()).to.eq(`Usuario ${id}`);
    });
  });

  it(`renders ${totalPages} page buttons`, () => {
    page.pageButtons.should('have.length', totalPages);
  });

  it(`shows the first ${perPage} rows on page 1`, { tags: '@smoke' }, () => {
    page.shouldShowIds(1, perPage);
  });

  it('shows the remaining rows on page 2', { tags: '@smoke' }, () => {
    page.goToPage(2).shouldShowIds(perPage + 1, totalRows);
  });

  it('allows going back to page 1', () => {
    page.goToPage(2).goToPage(1).shouldShowIds(1, perPage);
  });

  it('keeps the results when clicking the current page', () => {
    page.goToPage(1).shouldShowIds(1, perPage);
  });

  it('highlights the active page', { tags: '@bug' }, () => {
    page.goToPage(2);
    page.pageButton(2).parent().should('have.class', 'active');
    page.pageButton(1).parent().should('not.have.class', 'active');
  });
});
