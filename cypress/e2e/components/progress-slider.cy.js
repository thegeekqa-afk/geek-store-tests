import { ProgressSliderPage } from '../../pages';

describe('Progress / Slider', { tags: ['@regression', '@components'] }, () => {
  const page = new ProgressSliderPage();

  beforeEach(() => {
    page.open();
  });

  it('starts in sync at 50%', { tags: '@smoke' }, () => {
    page.shouldShowProgress(50);
  });

  it('defines the slider boundaries (0 - 100)', () => {
    page.slider.should('have.attr', 'min', '0').and('have.attr', 'max', '100');
    page.progressBar.should('have.attr', 'role', 'progressbar');
  });

  // Boundary value analysis + representative values.
  [0, 1, 25, 75, 99, 100].forEach((value) => {
    it(`updates the progress bar when the slider moves to ${value}`, () => {
      page.setSlider(value).shouldShowProgress(value);
    });
  });

  it('clamps values above the maximum (150 -> 100)', () => {
    page.setSlider(150).shouldShowProgress(100);
  });

  it('clamps values below the minimum (-20 -> 0)', () => {
    page.setSlider(-20).shouldShowProgress(0);
  });

  it('reflects several consecutive changes', () => {
    [10, 90, 40].forEach((value) => page.setSlider(value).shouldShowProgress(value));
  });
});
