import BasePage from '../BasePage';

const selectors = {
  progressBar: '#progressBar',
  slider: '#slider',
};

export default class ProgressSliderPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('progress-slider');
  }

  get progressBar() {
    return cy.get(selectors.progressBar);
  }

  get slider() {
    return cy.get(selectors.slider);
  }

  /** Range inputs cannot be typed into: set the value and fire the `input` event the app listens to. */
  setSlider(value) {
    this.slider.invoke('val', value).trigger('input');
    return this;
  }

  shouldShowProgress(percent) {
    this.slider.should('have.value', String(percent));
    this.progressBar.should('have.text', `${percent}%`).and(($bar) => {
      expect($bar[0].style.width).to.eq(`${percent}%`);
    });
    return this;
  }
}
