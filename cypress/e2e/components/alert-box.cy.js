import { AlertBoxPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Alert Box', { tags: ['@regression', '@components'] }, () => {
  const page = new AlertBoxPage();

  beforeEach(() => {
    page.open();
  });

  it('muestra la alerta de advertencia con icono y mensaje', { tags: '@smoke' }, () => {
    page.alert
      .should('be.visible')
      .and('have.class', 'alert-warning')
      .and('contain.text', ui.alert.text);
    page.strongText.should('have.text', ui.alert.strong);
    page.icon.should('be.visible');
  });

  it('expone role="alert" para lectores de pantalla', () => {
    page.alert.should('have.attr', 'role', 'alert');
  });

  it('se elimina del DOM al cerrarla con el botón X', { tags: '@smoke' }, () => {
    page.close().shouldBeDismissed();
  });

  it('reaparece tras recargar la página', () => {
    page.close().shouldBeDismissed();
    cy.reload();
    page.alert.should('be.visible');
  });
});
