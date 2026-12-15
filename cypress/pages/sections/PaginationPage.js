import BasePage from '../BasePage';

const selectors = {
  table: '#dataTable',
  headers: '#dataTable thead th',
  rows: '#dataTable tbody tr',
  pageButtons: '#pageNav .page-link',
  pageButton: (page) => `#pageNav .page-link[data-page="${page}"]`,
};

export default class PaginationPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('pagination');
  }

  get table() {
    return cy.get(selectors.table);
  }

  get headers() {
    return cy.get(selectors.headers);
  }

  get rows() {
    return cy.get(selectors.rows);
  }

  get visibleRows() {
    return cy.get(selectors.rows).filter(':visible');
  }

  get pageButtons() {
    return cy.get(selectors.pageButtons);
  }

  pageButton(page) {
    return cy.get(selectors.pageButton(page));
  }

  goToPage(page) {
    this.pageButton(page).click();
    return this;
  }

  /** Asserts the visible rows are exactly the ids [first..last]. */
  shouldShowIds(first, last) {
    const expected = Array.from({ length: last - first + 1 }, (_, i) => String(first + i));
    this.visibleRows.should('have.length', expected.length);
    this.visibleRows.find('td:first-child').then(($cells) => {
      expect(Cypress._.map($cells, 'innerText')).to.deep.equal(expected);
    });
    return this;
  }
}
