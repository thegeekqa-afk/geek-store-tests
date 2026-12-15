import { BasePage } from '../../pages';
import sections from '../../fixtures/sections.json';

/**
 * Checks the browser capabilities the site relies on. Run this spec with every
 * browser (npm run test:cross-browser) to detect engine-specific gaps.
 */
describe('Compatibilidad del navegador', { tags: ['@cross-browser', '@smoke'] }, () => {
  const page = new BasePage();

  before(() => {
    const { name, family, version, majorVersion } = Cypress.browser;
    cy.log(`Navegador: ${name} (${family}) v${version}`);
    expect(majorVersion, 'versión mayor del navegador').to.be.a('number').and.greaterThan(0);
  });

  beforeEach(() => {
    page.open();
  });

  it('soporta nativamente los tipos de input usados por el sitio', () => {
    cy.document().then((doc) => {
      ['date', 'color', 'range', 'email', 'file'].forEach((type) => {
        const input = doc.createElement('input');
        input.setAttribute('type', type);
        expect(input.type, `input[type=${type}] soportado`).to.eq(type);
      });
    });
  });

  it('soporta las características CSS necesarias', () => {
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

  it('expone las APIs de validación de formularios y archivos', () => {
    cy.window().then((win) => {
      expect(win.HTMLFormElement.prototype.checkValidity).to.be.a('function');
      expect(win.HTMLInputElement.prototype.reportValidity).to.be.a('function');
      expect(win.DataTransfer).to.be.a('function');
      expect(win.FileList).to.exist;
    });
  });

  it('inicializa los componentes JS de Bootstrap', () => {
    cy.window().then((win) => {
      const tooltip = win.document.querySelector('[data-bs-toggle="tooltip"]');
      const popover = win.document.querySelector('[data-bs-toggle="popover"]');
      const carousel = win.document.querySelector('#myCarousel');
      expect(win.bootstrap.Tooltip.getInstance(tooltip), 'tooltip').to.exist;
      expect(win.bootstrap.Popover.getInstance(popover), 'popover').to.exist;
      expect(win.bootstrap.Carousel.getInstance(carousel), 'carousel').to.exist;
    });
  });

  it('recorre todas las secciones sin errores de JavaScript', () => {
    // Cypress fails the test on any uncaught exception, so this is an implicit error check.
    sections.forEach(({ id }) => {
      page.sidebar.goTo(id);
      page.layout.shouldDisplayOnly(id);
    });
  });

  it('renderiza la fuente de iconos de Bootstrap', () => {
    cy.get('.bi-exclamation-triangle-fill').should(($icon) => {
      const content = getComputedStyle($icon[0], '::before').content;
      expect(content, 'glyph del icono').to.not.be.oneOf(['none', 'normal', '']);
    });
  });
});
