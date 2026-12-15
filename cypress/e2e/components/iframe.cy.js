import { IframePage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Iframe', { tags: ['@regression', '@components'] }, () => {
  const page = new IframePage();

  beforeEach(() => {
    page.open();
  });

  it('embebe la URL esperada con las dimensiones definidas', { tags: '@smoke' }, () => {
    page.iframe
      .should('be.visible')
      .and('have.attr', 'src', ui.iframe.src)
      .and('have.attr', 'width', '100%')
      .and('have.attr', 'height', '200');
  });

  it('ocupa todo el ancho de su contenedor', () => {
    page.iframe.then(($iframe) => {
      const parentWidth = $iframe.parent().width();
      expect($iframe.outerWidth()).to.be.closeTo(parentWidth, 1);
    });
  });

  // Reading a cross-origin frame requires disabling web security, which only Chromium supports.
  it(
    'carga el contenido del documento embebido',
    { browser: { family: 'chromium' }, tags: '@external' },
    () => {
      page.body.find('h1').should('have.text', ui.iframe.heading);
    },
  );
});
