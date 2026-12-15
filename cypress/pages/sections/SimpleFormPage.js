import BasePage from '../BasePage';

const selectors = {
  form: '#simpleForm',
  email: '#simpleForm input[type="email"]',
  feedback: '#simpleForm .invalid-feedback',
  submit: '#simpleForm button',
};

export default class SimpleFormPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('form-simple');
  }

  get form() {
    return cy.get(selectors.form);
  }

  get email() {
    return cy.get(selectors.email);
  }

  get feedback() {
    return cy.get(selectors.feedback);
  }

  fillEmail(value) {
    this.email.clear();
    if (value) this.email.type(value);
    return this;
  }

  submit() {
    cy.get(selectors.submit).click();
    return this;
  }

  shouldShowValidationError() {
    this.form.should('have.class', 'was-validated');
    this.email.should('match', ':invalid');
    this.feedback.should('be.visible');
    return this;
  }
}
