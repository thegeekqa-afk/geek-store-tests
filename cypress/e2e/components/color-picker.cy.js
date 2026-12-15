import { ColorPickerPage } from '../../pages';

const HEX_COLOR = /^#[0-9a-f]{6}$/;

describe('Color Picker', { tags: ['@regression', '@components'] }, () => {
  const page = new ColorPickerPage();

  beforeEach(() => {
    page.open();
  });

  it('renders a color input with the default value', { tags: '@smoke' }, () => {
    page.label.should('contain.text', 'Elige un color');
    page.input.should('be.visible').and('have.attr', 'type', 'color').and('have.value', '#0d6efd');
  });

  ['#ff0000', '#00ff00', '#0000ff', '#000000', '#ffffff', '#ff5733'].forEach((hex) => {
    it(`allows picking the color ${hex}`, () => {
      page.pickColor(hex);
      page.input.should('have.value', hex);
    });
  });

  it('normalizes uppercase values to lowercase', () => {
    page.pickColor('#ABCDEF');
    page.input.should('have.value', '#abcdef');
  });

  // Browsers sanitize differently (Chromium parses CSS color names, others fall back to
  // #000000), so the contract checked here is the one shared by all of them.
  ['not-a-color', '#12', 'red'].forEach((value) => {
    it(`always keeps a valid #rrggbb value after setting "${value}"`, () => {
      page.pickColor(value);
      page.input.invoke('val').should('match', HEX_COLOR);
    });
  });
});
