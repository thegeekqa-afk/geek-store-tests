import { BasePage } from '../../pages';
import sections from '../../fixtures/sections.json';

/**
 * Checks the browser capabilities the site relies on. Run this spec in every
 * browser (npm run test:cross-browser) to detect engine-specific gaps.
 */
describe('Browser compatibility', { tags: ['@cross-browser', '@smoke'] }, () => {
  const page = new BasePage();

  before(() => {
    const { name, family, version, majorVersion } = Cypress.browser;
    cy.log(`Browser: ${name} (${family}) v${version}`);
    // majorVersion is reported as a string by some browsers.
    expect(Number(majorVersion), 'browser major version').to.be.greaterThan(0);
  });

  beforeEach(() => {
    page.open();
  });

  it('natively supports the input types used by the site', () => {
    cy.document().then((doc) => {
      ['date', 'color', 'range', 'email', 'file'].forEach((type) => {
        const input = doc.createElement('input');
        input.setAttribute('type', type);
        expect(input.type, `input[type=${type}] supported`).to.eq(type);
      });
    });
  });

  it('supports the required CSS features', () => {
    cy.window().then((win) => {
      const features = [
        ['display', 'flex'],
        ['position', 'sticky'],
        ['transform-style', 'preserve-3d'],
        ['backface-visibility', 'hidden'],
        ['perspective', '1000px'],
      ];
      features.forEach(([prop, value]) => {
        expect(win.CSS.supports(prop, value), `${prop}: ${value}`).to.be.true;
      });
    });
  });

  it('exposes the form validation and file APIs', () => {
    cy.window().then((win) => {
      expect(win.HTMLFormElement.prototype.checkValidity).to.be.a('function');
      expect(win.HTMLInputElement.prototype.reportValidity).to.be.a('function');
      expect(win.DataTransfer).to.be.a('function');
      expect(win.FileList).to.exist;
    });
  });

  it('initializes the Bootstrap JS components', () => {
    cy.window().then((win) => {
      const tooltip = win.document.querySelector('[data-bs-toggle="tooltip"]');
      const popover = win.document.querySelector('[data-bs-toggle="popover"]');
      const carousel = win.document.querySelector('#myCarousel');
      expect(win.bootstrap.Tooltip.getInstance(tooltip), 'tooltip').to.exist;
      expect(win.bootstrap.Popover.getInstance(popover), 'popover').to.exist;
      expect(win.bootstrap.Carousel.getInstance(carousel), 'carousel').to.exist;
    });
  });

  it('walks through every section without JavaScript errors', () => {
    // Cypress fails the test on any uncaught exception, so this is an implicit error check.
    sections.forEach(({ id }) => {
      page.sidebar.goTo(id);
      page.layout.shouldDisplayOnly(id);
    });
  });

  it('renders the Bootstrap Icons font', () => {
    cy.get('.bi-exclamation-triangle-fill').should(($icon) => {
      const content = getComputedStyle($icon[0], '::before').content;
      expect(content, 'icon glyph').to.not.be.oneOf(['none', 'normal', '']);
    });
  });
});
