import { AccordionPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Accordion', { tags: ['@regression', '@components'] }, () => {
  const page = new AccordionPage();

  beforeEach(() => {
    page.open();
  });

  it('displays the 4 items with their titles', { tags: '@smoke' }, () => {
    page.buttons.should('have.length', ui.accordion.length);
    page.buttons.each(($btn, index) => {
      expect($btn.text().trim()).to.eq(ui.accordion[index]);
    });
  });

  it('starts with only the first panel expanded', () => {
    page.openPanels.should('have.length', 1);
    page.shouldBeExpanded(0);
    [1, 2, 3].forEach((index) => page.shouldBeCollapsed(index));
  });

  ui.accordion.forEach((title, index) => {
    if (index === 0) return;
    it(`expands "${title}" and collapses the others (exclusive behaviour)`, () => {
      page.toggle(title);
      page.shouldBeExpanded(index);
      page.openPanels.should('have.length', 1);
    });
  });

  it('collapses an open panel when clicked again (all closed)', () => {
    page.toggle(ui.accordion[0]);
    page.shouldBeCollapsed(0);
    page.openPanels.should('have.length', 0);
  });

  it('displays the right content in each panel', () => {
    page.panel(0).find('img').should('have.length', 2);

    page.toggle('Texto Largo');
    page.panel(1).find('p').should('have.length', 2).first().should('contain.text', 'Lorem ipsum');

    page.toggle('Imagen y Descripción');
    page.panel(2).should('contain.text', 'Descripción detallada').find('img').should('be.visible');

    page.toggle('Código de Ejemplo');
    page.panel(3).find('pre code').should('contain.text', '<div class="flip-card">');
  });

  it('updates aria-expanded on the buttons when toggling', () => {
    page.toggle('Texto Largo');
    page.button('Texto Largo').should('have.attr', 'aria-expanded', 'true');
    page.button('Galería').should('have.attr', 'aria-expanded', 'false');
  });
});
