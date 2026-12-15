import { IframePage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Iframe', { tags: ['@regression', '@components'] }, () => {
  const page = new IframePage();

  beforeEach(() => {
    page.open();
  });

  it('embeds the expected URL with the defined dimensions', { tags: '@smoke' }, () => {
    page.iframe
      .should('be.visible')
      .and('have.attr', 'src', ui.iframe.src)
      .and('have.attr', 'width', '100%')
      .and('have.attr', 'height', '200');
  });

  it('spans the full width of its container', () => {
    page.iframe.then(($iframe) => {
      expect($iframe.outerWidth()).to.be.closeTo($iframe.parent().width(), 1);
    });
  });

  // Reading a cross-origin frame requires disabling web security, which only Chromium supports.
  // The assertion targets the document title because the third-party page content may change.
  it(
    'loads the embedded document',
    { browser: { family: 'chromium' }, tags: '@external' },
    () => {
      page.document.its('title').should('eq', ui.iframe.documentTitle);
      page.body.should('not.be.empty');
    },
  );
});
