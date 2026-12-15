import { ProgressSliderPage } from '../../pages';

describe('Progreso / Slider', { tags: ['@regression', '@components'] }, () => {
  const page = new ProgressSliderPage();

  beforeEach(() => {
    page.open();
  });

  it('inicia sincronizado en 50%', { tags: '@smoke' }, () => {
    page.shouldShowProgress(50);
  });

  it('define los límites del slider (0 - 100)', () => {
    page.slider.should('have.attr', 'min', '0').and('have.attr', 'max', '100');
    page.progressBar.should('have.attr', 'role', 'progressbar');
  });

  // Boundary value analysis + representative values.
  [0, 1, 25, 75, 99, 100].forEach((value) => {
    it(`actualiza la barra de progreso al mover el slider a ${value}`, () => {
      page.setSlider(value).shouldShowProgress(value);
    });
  });

  it('limita valores superiores al máximo (150 -> 100)', () => {
    page.setSlider(150).shouldShowProgress(100);
  });

  it('limita valores inferiores al mínimo (-20 -> 0)', () => {
    page.setSlider(-20).shouldShowProgress(0);
  });

  it('refleja múltiples cambios consecutivos', () => {
    [10, 90, 40].forEach((value) => page.setSlider(value).shouldShowProgress(value));
  });
});
