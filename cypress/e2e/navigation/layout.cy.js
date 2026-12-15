import { BasePage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Layout general', { tags: ['@regression', '@navigation'] }, () => {
  const page = new BasePage();

  beforeEach(() => {
    page.open();
  });

  it('carga la página con el título del documento correcto', { tags: '@smoke' }, () => {
    cy.title().should('eq', ui.pageTitle);
    cy.document().its('documentElement.lang').should('eq', 'es');
  });

  it('muestra el header con título y subtítulo', { tags: '@smoke' }, () => {
    page.layout.header.should('be.visible');
    page.layout.headerTitle.should('have.text', ui.header.title);
    page.layout.headerSubtitle.should('have.text', ui.header.subtitle);
  });

  it('muestra el footer con el copyright', () => {
    page.layout.footer.scrollIntoView().should('be.visible').and('contain.text', ui.footer);
  });

  it('declara el meta viewport para dispositivos móviles', () => {
    cy.get('meta[name="viewport"]')
      .should('have.attr', 'content')
      .and('contain', 'width=device-width');
  });

  it('carga Bootstrap sin errores de JavaScript', () => {
    cy.window().its('bootstrap.Modal.VERSION').should('match', /^5\./);
  });
});
