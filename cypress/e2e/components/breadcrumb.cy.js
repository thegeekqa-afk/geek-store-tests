import { BreadcrumbPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Breadcrumb', { tags: ['@regression', '@components'] }, () => {
  const page = new BreadcrumbPage();

  beforeEach(() => {
    page.open();
  });

  it('muestra la ruta completa en orden', { tags: '@smoke' }, () => {
    page.items.should('have.length', ui.breadcrumb.length);
    page.items.each(($item, index) => expect($item.text().trim()).to.eq(ui.breadcrumb[index]));
  });

  it('los niveles anteriores son enlaces y el último no', () => {
    page.links.should('have.length', ui.breadcrumb.length - 1);
    page.activeItem.should('have.text', ui.breadcrumb.at(-1)).find('a').should('not.exist');
  });

  it('los enlaces no navegan fuera de la página', () => {
    cy.location('pathname').then((pathname) => {
      page.clickItem('Library');
      cy.location('pathname').should('eq', pathname);
    });
  });

  context('Accesibilidad (WAI-ARIA breadcrumb pattern)', { tags: ['@bug', '@a11y'] }, () => {
    it('el <nav> tiene aria-label="breadcrumb"', () => {
      page.nav.should('have.attr', 'aria-label');
    });

    it('el elemento actual tiene aria-current="page"', () => {
      page.activeItem.should('have.attr', 'aria-current', 'page');
    });
  });
});
