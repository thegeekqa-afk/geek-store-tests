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

  ['not-a-color', '#12'].forEach((value) => {
    it(`sanitizes the malformed value "${value}" back to the default #000000`, () => {
      page.pickColor(value);
      page.input.should('have.value', '#000000');
    });
  });

  // Browsers sanitize CSS color names differently (Chromium parses them, others fall back
  // to #000000), so only the shared contract -- still a valid #rrggbb -- is checked here.
  it('always keeps a valid #rrggbb value after setting the CSS color name "red"', () => {
    page.pickColor('red');
    page.input.invoke('val').should('match', HEX_COLOR);
  });
});
