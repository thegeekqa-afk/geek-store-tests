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

  /** Only usable in Chromium browsers (cross-origin frame + chromeWebSecurity:false). */
  get body() {
    return cy.getIframeBody(`#main > section#${this.sectionId} ${selectors.iframe}`);
  }
}
