import BasePage from '../BasePage';

const selectors = {
  alert: '.alert[role="alert"]',
  icon: '.alert .bi-exclamation-triangle-fill',
  strong: '.alert strong',
  closeButton: '.alert .btn-close',
};

export default class AlertBoxPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('alertbox');
  }

  get alert() {
    return this.find(selectors.alert);
  }

  get icon() {
    return this.find(selectors.icon);
  }

  get strongText() {
    return this.find(selectors.strong);
  }

  close() {
    this.find(selectors.closeButton).click();
    return this;
  }

  shouldBeDismissed() {
    // Bootstrap removes the dismissed alert from the DOM.
    this.section.find(selectors.alert).should('not.exist');
    return this;
  }
}
