import BasePage from '../BasePage';

const selectors = {
  form: '#multistepForm',
  step: (n) => `#step${n}`,
  steps: '#multistepForm .step',
  activeStep: '#multistepForm .step.active',
  name: '#ms-name',
  email: '#ms-email',
  summary: '#ms-summary',
  next1: '#next1',
  next2: '#next2',
  prev2: '#prev2',
  prev3: '#prev3',
  submit: '#step3 button[type="submit"]',
};

export default class MultiStepFormPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('form-multistep');
  }

  get form() {
    return cy.get(selectors.form);
  }

  get activeStep() {
    return cy.get(selectors.activeStep);
  }

  get name() {
    return cy.get(selectors.name);
  }

  get email() {
    return cy.get(selectors.email);
  }

  get summary() {
    return cy.get(selectors.summary);
  }

  step(n) {
    return cy.get(selectors.step(n));
  }

  fillName(name) {
    this.name.clear();
    if (name) this.name.type(name);
    return this;
  }

  fillEmail(email) {
    this.email.clear();
    if (email) this.email.type(email);
    return this;
  }

  nextFromStep1() {
    cy.get(selectors.next1).click();
    return this;
  }

  nextFromStep2() {
    cy.get(selectors.next2).click();
    return this;
  }

  backFromStep2() {
    cy.get(selectors.prev2).click();
    return this;
  }

  backFromStep3() {
    cy.get(selectors.prev3).click();
    return this;
  }

  submit() {
    cy.get(selectors.submit).click();
    return this;
  }

  /** Completes steps 1 and 2 and lands on the confirmation step. */
  completeUntilConfirmation({ name, email }) {
    this.fillName(name).nextFromStep1();
    this.shouldBeOnStep(2);
    this.fillEmail(email).nextFromStep2();
    this.shouldBeOnStep(3);
    return this;
  }

  /** Functional state: exactly one step carries the `active` class. */
  shouldBeOnStep(n) {
    cy.get(selectors.activeStep).should('have.length', 1).and('have.id', `step${n}`);
    return this;
  }

  /** Visual state: only the active step should be rendered to the user. */
  shouldOnlyDisplayStep(n) {
    cy.get(selectors.steps).filter(':visible').should('have.length', 1).and('have.id', `step${n}`);
    return this;
  }
}
