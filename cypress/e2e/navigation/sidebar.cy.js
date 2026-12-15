import { BasePage } from '../../pages';
import sections from '../../fixtures/sections.json';

describe('Navegación por el sidebar', { tags: ['@regression', '@navigation'] }, () => {
  const page = new BasePage();

  beforeEach(() => {
    page.open();
  });

  it('lista todas las secciones en el orden esperado', { tags: '@smoke' }, () => {
    page.sidebar.title.should('have.text', 'Secciones');
    page.sidebar.links.should('have.length', sections.length);
    page.sidebar.links.each(($link, index) => {
      expect($link.text().trim()).to.eq(sections[index].label);
      expect($link.attr('data-section')).to.eq(sections[index].id);
    });
  });

  it('cada enlace apunta a una sección existente en el DOM', () => {
    sections.forEach(({ id }) => {
      cy.get(`#main > section#${id}`).should('exist');
    });
  });

  it('muestra "Alert Box" como sección por defecto', { tags: '@smoke' }, () => {
    page.layout.shouldDisplayOnly('alertbox');
  });

  sections.forEach(({ id, label, heading }) => {
    it(`navega a "${label}" y muestra únicamente esa sección`, () => {
      page.sidebar.goTo(id);
      page.layout.shouldDisplayOnly(id);
      cy.get(`#main > section#${id} > h2`).should('be.visible').and('have.text', heading);
    });
  });

  it('no modifica la URL al navegar (preventDefault sobre href="#")', () => {
    cy.location('href').then((initialHref) => {
      page.sidebar.goTo('modal');
      cy.location('href').should('eq', initialHref);
      cy.location('hash').should('be.empty');
    });
  });

  it('permite navegar entre secciones de forma consecutiva', () => {
    const route = ['tabs', 'form-advanced', 'alertbox', 'random'];
    route.forEach((id) => {
      page.sidebar.goTo(id);
      page.layout.shouldDisplayOnly(id);
    });
  });

  it('vuelve a la sección por defecto al recargar la página', () => {
    page.sidebar.goTo('pagination');
    cy.reload();
    page.layout.shouldDisplayOnly('alertbox');
  });
});
