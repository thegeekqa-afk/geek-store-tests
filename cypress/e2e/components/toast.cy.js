import { ToastPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Toast', { tags: ['@regression', '@components'] }, () => {
  const page = new ToastPage();

  beforeEach(() => {
    page.open();
  });

  it('no se muestra antes de interactuar', () => {
    page.toast.should('not.have.class', 'show').and('not.be.visible');
  });

  it('se muestra con título y mensaje al hacer clic en "Mostrar Toast"', { tags: '@smoke' }, () => {
    page.show().shouldBeVisible();
    page.title.should('have.text', ui.toast.title);
    page.body.should('have.text', ui.toast.body);
  });

  it('se posiciona en la esquina superior derecha de la ventana', () => {
    page.show().shouldBeVisible();
    page.toast.then(($toast) => {
      const rect = $toast[0].getBoundingClientRect();
      const viewportWidth = Cypress.config('viewportWidth');
      expect(rect.top, 'cerca del borde superior').to.be.lessThan(100);
      expect(viewportWidth - rect.right, 'cerca del borde derecho').to.be.lessThan(100);
    });
  });

  it('se puede cerrar manualmente con el botón X', () => {
    page.show().shouldBeVisible();
    page.dismiss().shouldBeHidden();
  });

  it(`se oculta automáticamente tras ~${ui.toast.autohideMs} ms`, () => {
    page.toast.should('have.attr', 'data-bs-delay', String(ui.toast.autohideMs));
    page.show().shouldBeVisible();
    page.shouldBeHidden({ timeout: ui.toast.autohideMs + 3000 });
  });

  it('puede volver a mostrarse después de ocultarse', () => {
    page.show().shouldBeVisible();
    page.dismiss().shouldBeHidden();
    page.show().shouldBeVisible();
  });
});
