import { ModalPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Modal', { tags: ['@regression', '@components'] }, () => {
  const page = new ModalPage();

  beforeEach(() => {
    page.open();
  });

  it('is hidden initially', () => {
    page.modal.should('not.be.visible').and('not.have.class', 'show');
  });

  it('opens showing title, body and image', { tags: '@smoke' }, () => {
    page.openModal();
    page.title.should('have.text', ui.modal.title);
    page.body.should('contain.text', ui.modal.body);
    page.image.should('be.visible').and('have.attr', 'alt', 'Ejemplo');
    page.backdrop.should('exist');
  });

  const closeStrategies = [
    { name: 'the X icon', close: () => page.closeWithIcon() },
    { name: 'the "Cerrar" button', close: () => page.closeWithButton() },
    { name: 'the Escape key', close: () => page.closeWithEscape() },
    { name: 'a click outside the dialog (backdrop)', close: () => page.closeWithBackdropClick() },
  ];

  closeStrategies.forEach(({ name, close }) => {
    it(`closes with ${name}`, () => {
      page.openModal();
      close();
      page.shouldBeClosed();
    });
  });

  it('keeps the modal open when clicking "Guardar" (no action bound)', () => {
    page.openModal();
    page.save();
    page.shouldBeOpen();
  });

  it('can be opened and closed repeatedly', () => {
    Cypress._.times(3, () => {
      page.openModal();
      page.closeWithButton();
      page.shouldBeClosed();
    });
  });
});
