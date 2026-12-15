import { ColorPickerPage } from '../../pages';

describe('Color Picker', { tags: ['@regression', '@components'] }, () => {
  const page = new ColorPickerPage();

  beforeEach(() => {
    page.open();
  });

  it('renderiza un input de color con el valor por defecto', { tags: '@smoke' }, () => {
    page.label.should('contain.text', 'Elige un color');
    page.input.should('be.visible').and('have.attr', 'type', 'color').and('have.value', '#0d6efd');
  });

  ['#ff0000', '#00ff00', '#0000ff', '#000000', '#ffffff', '#ff5733'].forEach((hex) => {
    it(`permite seleccionar el color ${hex}`, () => {
      page.pickColor(hex);
      page.input.should('have.value', hex);
    });
  });

  it('normaliza valores en mayúsculas a minúsculas', () => {
    page.pickColor('#ABCDEF');
    page.input.should('have.value', '#abcdef');
  });

  it('sanitiza valores no válidos a #000000 (comportamiento HTML estándar)', () => {
    page.pickColor('red');
    page.input.should('have.value', '#000000');
  });
});
