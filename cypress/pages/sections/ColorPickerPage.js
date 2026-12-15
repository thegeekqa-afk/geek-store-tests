import BasePage from '../BasePage';

const selectors = {
  input: 'input[type="color"]',
  label: 'label',
};

export default class ColorPickerPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('colorpicker');
  }

  get input() {
    return this.find(selectors.input);
  }

  get label() {
    return this.find(selectors.label);
  }

  /** The native color dialog cannot be automated: set the value and dispatch the events. */
  pickColor(hex) {
    this.input.invoke('val', hex).trigger('input').trigger('change');
    return this;
  }
}
