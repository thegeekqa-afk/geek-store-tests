import { AccordionPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Acordeón', { tags: ['@regression', '@components'] }, () => {
  const page = new AccordionPage();

  beforeEach(() => {
    page.open();
  });

  it('muestra los 4 ítems con sus títulos', { tags: '@smoke' }, () => {
    page.buttons.should('have.length', ui.accordion.length);
    page.buttons.each(($btn, index) => {
      expect($btn.text().trim()).to.eq(ui.accordion[index]);
    });
  });

  it('inicia con solo el primer panel expandido', () => {
    page.openPanels.should('have.length', 1);
    page.shouldBeExpanded(0);
    [1, 2, 3].forEach((index) => page.shouldBeCollapsed(index));
  });

  ui.accordion.forEach((title, index) => {
    if (index === 0) return;
    it(`expande "${title}" y colapsa el resto (comportamiento exclusivo)`, () => {
      page.toggle(title);
      page.shouldBeExpanded(index);
      page.openPanels.should('have.length', 1);
    });
  });

  it('colapsa un panel abierto al volver a hacer clic (todos cerrados)', () => {
    page.toggle(ui.accordion[0]);
    page.shouldBeCollapsed(0);
    page.openPanels.should('have.length', 0);
  });

  it('muestra el contenido correcto de cada panel', () => {
    page.panel(0).find('img').should('have.length', 2);

    page.toggle('Texto Largo');
    page.panel(1).find('p').should('have.length', 2).first().should('contain.text', 'Lorem ipsum');

    page.toggle('Imagen y Descripción');
    page.panel(2).should('contain.text', 'Descripción detallada').find('img').should('be.visible');

    page.toggle('Código de Ejemplo');
    page.panel(3).find('pre code').should('contain.text', '<div class="flip-card">');
  });

  it('actualiza aria-expanded en los botones al alternar', () => {
    page.toggle('Texto Largo');
    page.button('Texto Largo').should('have.attr', 'aria-expanded', 'true');
    page.button('Galería').should('have.attr', 'aria-expanded', 'false');
  });
});
