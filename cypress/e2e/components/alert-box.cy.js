import { AlertBoxPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Alert Box', { tags: ['@regression', '@components'] }, () => {
  const page = new AlertBoxPage();

  beforeEach(() => {
    page.open();
  });

  it('displays the warning alert with icon and message', { tags: '@smoke' }, () => {
    page.alert
      .should('be.visible')
      .and('have.class', 'alert-warning')
      .and('contain.text', ui.alert.text);
    page.strongText.should('have.text', ui.alert.strong);
    page.icon.should('be.visible');
  });

  it('exposes role="alert" for screen readers', () => {
    page.alert.should('have.attr', 'role', 'alert');
  });

  it('is removed from the DOM when dismissed with the close button', { tags: '@smoke' }, () => {
    page.close().shouldBeDismissed();
  });

  it('reappears after reloading the page', () => {
    page.close().shouldBeDismissed();
    cy.reload();
    page.alert.should('be.visible');
  });
});
