import { BasePage } from '../../pages';
import sections from '../../fixtures/sections.json';

describe('Sidebar navigation', { tags: ['@regression', '@navigation'] }, () => {
  const page = new BasePage();

  beforeEach(() => {
    page.open();
  });

  it('lists every section in the expected order', { tags: '@smoke' }, () => {
    page.sidebar.title.should('have.text', 'Secciones');
    page.sidebar.links.should('have.length', sections.length);
    page.sidebar.links.each(($link, index) => {
      expect($link.text().trim()).to.eq(sections[index].label);
      expect($link.attr('data-section')).to.eq(sections[index].id);
    });
  });

  it('points every link to an existing section', () => {
    sections.forEach(({ id }) => {
      cy.get(`#main > section#${id}`).should('exist');
    });
  });

  it('shows "Alert Box" as the default section', { tags: '@smoke' }, () => {
    page.layout.shouldDisplayOnly('alertbox');
  });

  sections.forEach(({ id, label, heading }) => {
    it(`navigates to "${label}" and displays only that section`, () => {
      page.sidebar.goTo(id);
      page.layout.shouldDisplayOnly(id);
      cy.get(`#main > section#${id} > h2`).should('be.visible').and('have.text', heading);
    });
  });

  it('does not change the URL when navigating (preventDefault on href="#")', () => {
    cy.location('href').then((initialHref) => {
      page.sidebar.goTo('modal');
      cy.location('href').should('eq', initialHref);
      cy.location('hash').should('be.empty');
    });
  });

  it('supports consecutive navigation between sections', () => {
    ['tabs', 'form-advanced', 'alertbox', 'random'].forEach((id) => {
      page.sidebar.goTo(id);
      page.layout.shouldDisplayOnly(id);
    });
  });

  it('returns to the default section after a page reload', () => {
    page.sidebar.goTo('pagination');
    cy.reload();
    page.layout.shouldDisplayOnly('alertbox');
  });
});
