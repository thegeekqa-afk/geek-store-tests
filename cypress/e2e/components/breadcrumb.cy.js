import { BreadcrumbPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Breadcrumb', { tags: ['@regression', '@components'] }, () => {
  const page = new BreadcrumbPage();

  beforeEach(() => {
    page.open();
  });

  it('displays the full path in order', { tags: '@smoke' }, () => {
    page.items.should('have.length', ui.breadcrumb.length);
    page.items.each(($item, index) => expect($item.text().trim()).to.eq(ui.breadcrumb[index]));
  });

  it('renders previous levels as links and the current level as plain text', () => {
    page.links.should('have.length', ui.breadcrumb.length - 1);
    page.activeItem.should('have.text', ui.breadcrumb.at(-1)).find('a').should('not.exist');
  });

  it('does not navigate away from the page when a link is clicked', () => {
    cy.location('pathname').then((pathname) => {
      page.clickItem('Library');
      cy.location('pathname').should('eq', pathname);
    });
  });

  context('Accessibility (WAI-ARIA breadcrumb pattern)', { tags: ['@bug', '@a11y'] }, () => {
    it('labels the <nav> with aria-label', () => {
      page.nav.should('have.attr', 'aria-label');
    });

    it('marks the current item with aria-current="page"', () => {
      page.activeItem.should('have.attr', 'aria-current', 'page');
    });
  });
});
