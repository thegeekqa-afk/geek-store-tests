import { BasePage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Page layout', { tags: ['@regression', '@navigation'] }, () => {
  const page = new BasePage();

  beforeEach(() => {
    page.open();
  });

  it('loads the page with the expected document title and language', { tags: '@smoke' }, () => {
    cy.title().should('eq', ui.pageTitle);
    cy.document().its('documentElement.lang').should('eq', 'es');
  });

  it('displays the header title and subtitle', { tags: '@smoke' }, () => {
    page.layout.header.should('be.visible');
    page.layout.headerTitle.should('have.text', ui.header.title);
    page.layout.headerSubtitle.should('have.text', ui.header.subtitle);
  });

  it('displays the footer copyright', () => {
    page.layout.footer.scrollIntoView().should('be.visible').and('contain.text', ui.footer);
  });

  it('declares a mobile-friendly viewport meta tag', () => {
    cy.get('meta[name="viewport"]')
      .should('have.attr', 'content')
      .and('contain', 'width=device-width');
  });

  it('loads Bootstrap 5 without JavaScript errors', () => {
    cy.window().its('bootstrap.Modal.VERSION').should('match', /^5\./);
  });
});
