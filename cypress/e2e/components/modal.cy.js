import { ModalPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Modal', { tags: ['@regression', '@components'] }, () => {
  const page = new ModalPage();

  beforeEach(() => {
    page.open();
  });

  it('está oculto inicialmente', () => {
    page.modal.should('not.be.visible').and('not.have.class', 'show');
  });

  it('se abre mostrando título, cuerpo e imagen', { tags: '@smoke' }, () => {
    page.openModal();
    page.title.should('have.text', ui.modal.title);
    page.body.should('contain.text', ui.modal.body);
    page.image.should('be.visible').and('have.attr', 'alt', 'Ejemplo');
    page.backdrop.should('exist');
  });

  const closeStrategies = [
    { name: 'el ícono X', close: () => page.closeWithIcon() },
    { name: 'el botón "Cerrar"', close: () => page.closeWithButton() },
    { name: 'la tecla Escape', close: () => page.closeWithEscape() },
    { name: 'un clic fuera del diálogo (backdrop)', close: () => page.closeWithBackdropClick() },
  ];

  closeStrategies.forEach(({ name, close }) => {
    it(`se cierra con ${name}`, () => {
      page.openModal();
      close();
      page.shouldBeClosed();
    });
  });

  it('el botón "Guardar" no cierra el modal (no tiene acción asociada)', () => {
    page.openModal();
    page.save();
    page.shouldBeOpen();
  });

  it('puede abrirse y cerrarse repetidamente', () => {
    Cypress._.times(3, () => {
      page.openModal();
      page.closeWithButton();
      page.shouldBeClosed();
    });
  });
});
