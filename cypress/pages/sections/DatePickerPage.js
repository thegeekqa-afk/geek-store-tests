import BasePage from '../BasePage';

const selectors = {
  input: '#dp',
  label: 'label[for="dp"]',
  feedback: '.invalid-feedback',
};

export default class DatePickerPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('datepicker');
  }

  get input() {
    return this.find(selectors.input);
  }

  get label() {
    return this.find(selectors.label);
  }

  /** @param {string} isoDate date in yyyy-MM-dd (format required by input[type=date]) */
  selectDate(isoDate) {
    this.input.clear();
    this.input.type(isoDate);
    return this;
  }

  clear() {
    this.input.clear();
    return this;
  }

  shouldHaveValue(isoDate) {
    this.input.should('have.value', isoDate);
    return this;
  }
}
