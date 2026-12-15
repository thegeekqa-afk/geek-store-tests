import BasePage from '../BasePage';

const selectors = {
  trigger: '#toastBtn',
  toast: '#toastExample',
  title: '#toastExample .toast-header strong',
  body: '#toastExample .toast-body',
  close: '#toastExample .btn-close',
};

export default class ToastPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('toast');
  }

  get trigger() {
    return cy.get(selectors.trigger);
  }

  get toast() {
    return cy.get(selectors.toast);
  }

  get title() {
    return cy.get(selectors.title);
  }

  get body() {
    return cy.get(selectors.body);
  }

  show() {
    this.trigger.click();
    return this;
  }

  dismiss() {
    cy.get(selectors.close).click();
    return this;
  }

  shouldBeVisible() {
    this.toast.should('have.class', 'show').and('be.visible');
    return this;
  }

  /** @param {{ timeout?: number }} [options] use a timeout to wait for the auto-hide */
  shouldBeHidden(options = {}) {
    cy.get(selectors.toast, options).should('not.have.class', 'show').and('not.be.visible');
    return this;
  }
}
