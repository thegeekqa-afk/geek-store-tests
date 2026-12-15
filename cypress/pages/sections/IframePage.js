import BasePage from '../BasePage';

const selectors = {
  iframe: 'iframe',
};

export default class IframePage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('iframe');
  }

  get iframe() {
    return this.find(selectors.iframe);
  }

  /**
   * Yields the embedded document once it has navigated away from about:blank.
   * Only usable in Chromium browsers (cross-origin frame + chromeWebSecurity:false).
   */
  get document() {
    return this.iframe
      .its('0.contentDocument')
      .should((doc) => {
        expect(doc.location.href, 'iframe navigated').to.not.eq('about:blank');
        expect(doc.readyState, 'iframe readyState').to.eq('complete');
      });
  }

  get body() {
    return this.document.its('body').then(cy.wrap);
  }
}
