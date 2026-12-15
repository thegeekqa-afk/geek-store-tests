import BasePage from '../BasePage';

const selectors = {
  form: '#advancedForm',
  successAlert: '#advanced-alert',
  name: '#adv-name',
  email: '#adv-email',
  country: '#adv-country',
  countryOptions: '#adv-country option',
  gender: (value) => `input[name="adv-gender"][value="${value}"]`,
  genderRadios: 'input[name="adv-gender"]',
  hobby: (value) => `#adv-hobby-${value}`,
  hobbies: '#advancedForm input[type="checkbox"]',
  hobbiesError: '#hobbies-error',
  submit: '#adv-submit-btn',
  cancel: '#adv-cancel-btn',
};

export default class AdvancedFormPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('form-advanced');
  }

  get form() {
    return cy.get(selectors.form);
  }

  get successAlert() {
    return cy.get(selectors.successAlert);
  }

  get name() {
    return cy.get(selectors.name);
  }

  get email() {
    return cy.get(selectors.email);
  }

  get country() {
    return cy.get(selectors.country);
  }

  get countryOptions() {
    return cy.get(selectors.countryOptions);
  }

  get genderRadios() {
    return cy.get(selectors.genderRadios);
  }

  get hobbies() {
    return cy.get(selectors.hobbies);
  }

  get hobbiesError() {
    return cy.get(selectors.hobbiesError);
  }

  /** The gender error has no id: it is the feedback inside the radio group container. */
  get genderError() {
    return cy.get(selectors.genderRadios).first().parents('.mb-3').find('.invalid-feedback');
  }

  /** Feedback element that follows a given field (name, email, country). */
  feedbackFor(field) {
    return cy.get(selectors[field]).siblings('.invalid-feedback');
  }

  gender(value) {
    return cy.get(selectors.gender(value));
  }

  hobby(value) {
    return cy.get(selectors.hobby(value));
  }

  fillName(value) {
    this.name.clear();
    if (value) this.name.type(value);
    return this;
  }

  fillEmail(value) {
    this.email.clear();
    if (value) this.email.type(value);
    return this;
  }

  selectCountry(value) {
    this.country.select(value);
    return this;
  }

  selectGender(value) {
    this.gender(value).check();
    return this;
  }

  checkHobbies(values) {
    values.forEach((value) => this.hobby(value).check());
    return this;
  }

  uncheckHobbies(values) {
    values.forEach((value) => this.hobby(value).uncheck());
    return this;
  }

  /**
   * Fills the whole form. Any key set to null/undefined is skipped, which makes it
   * easy to build negative scenarios from the valid fixture.
   */
  fillForm({ name, email, country, gender, hobbies } = {}) {
    if (name) this.fillName(name);
    if (email) this.fillEmail(email);
    if (country) this.selectCountry(country);
    if (gender) this.selectGender(gender);
    if (hobbies && hobbies.length) this.checkHobbies(hobbies);
    return this;
  }

  submit() {
    cy.get(selectors.submit).click();
    return this;
  }

  cancel() {
    cy.get(selectors.cancel).click();
    return this;
  }

  shouldBeSubmittedSuccessfully(message) {
    this.successAlert.should('be.visible').and('not.have.class', 'd-none').and('contain.text', message);
    this.form.should('not.have.class', 'was-validated');
    return this;
  }

  shouldNotBeSubmitted() {
    this.successAlert.should('have.class', 'd-none').and('not.be.visible');
    return this;
  }

  shouldBeEmpty() {
    this.name.should('have.value', '');
    this.email.should('have.value', '');
    this.country.should('have.value', '');
    this.genderRadios.should('not.be.checked');
    this.hobbies.should('not.be.checked');
    return this;
  }
}
