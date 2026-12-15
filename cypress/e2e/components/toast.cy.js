import { ToastPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Toast', { tags: ['@regression', '@components'] }, () => {
  const page = new ToastPage();

  beforeEach(() => {
    page.open();
  });

  it('is not displayed before any interaction', () => {
    page.toast.should('not.have.class', 'show').and('not.be.visible');
  });

  it('shows title and message when clicking "Mostrar Toast"', { tags: '@smoke' }, () => {
    page.show().shouldBeVisible();
    page.title.should('have.text', ui.toast.title);
    page.body.should('have.text', ui.toast.body);
  });

  it('is positioned at the top-right corner of the viewport', () => {
    page.show().shouldBeVisible();
    page.toast.then(($toast) => {
      const rect = $toast[0].getBoundingClientRect();
      const viewportWidth = $toast[0].ownerDocument.documentElement.clientWidth;
      expect(rect.top, 'close to the top edge').to.be.lessThan(100);
      expect(viewportWidth - rect.right, 'close to the right edge').to.be.lessThan(100);
    });
  });

  it('can be dismissed manually with the close button', () => {
    page.show().shouldBeVisible();
    page.dismiss().shouldBeHidden();
  });

  it(`hides automatically after ~${ui.toast.autohideMs} ms`, () => {
    page.toast.should('have.attr', 'data-bs-delay', String(ui.toast.autohideMs));
    page.show().shouldBeVisible();
    page.shouldBeHidden({ timeout: ui.toast.autohideMs + 3000 });
  });

  it('can be shown again after being hidden', () => {
    page.show().shouldBeVisible();
    page.dismiss().shouldBeHidden();
    page.show().shouldBeVisible();
  });
});
