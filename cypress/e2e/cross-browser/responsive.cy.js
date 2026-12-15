import { BasePage, ModalPage, CarouselPage, AdvancedFormPage } from '../../pages';
import devices from '../../fixtures/devices.json';
import data from '../../fixtures/formData.json';

/** Bootstrap `md` breakpoint: below it the .col-md-* columns stack vertically. */
const MD_BREAKPOINT = 768;

/**
 * Device emulation: every profile in devices.json is exercised in the current browser.
 * Viewport is set with cy.viewport and navigator.userAgent is emulated in the page so
 * UA-dependent code paths would also be covered.
 */
describe('Responsive / emulación de dispositivos', { tags: ['@cross-browser', '@responsive'] }, () => {
  Object.values(devices).forEach((device) => {
    const { width, height } = device.viewport;
    const stacked = width < MD_BREAKPOINT;

    context(`${device.label} (${width}x${height}) - ${device.type}`, () => {
      const visitOptions = {
        onBeforeLoad(win) {
          if (device.userAgent) {
            Object.defineProperty(win.navigator, 'userAgent', { value: device.userAgent });
          }
        },
      };

      beforeEach(() => {
        cy.viewport(width, height);
      });

      it('carga sin desbordamiento horizontal', { tags: '@smoke' }, () => {
        new BasePage().open(visitOptions);
        cy.assertNoHorizontalScroll();
        if (device.userAgent) {
          cy.window().its('navigator.userAgent').should('eq', device.userAgent);
        }
      });

      it(`muestra el sidebar ${stacked ? 'apilado sobre' : 'junto al'} contenido`, () => {
        const page = new BasePage().open(visitOptions);
        page.sidebar.root.then(($sidebar) => {
          page.layout.main.then(($main) => {
            const sidebar = $sidebar[0].getBoundingClientRect();
            const main = $main[0].getBoundingClientRect();
            if (stacked) {
              expect(sidebar.bottom, 'sidebar encima del main').to.be.at.most(main.top + 1);
              expect(sidebar.width, 'sidebar a todo el ancho').to.be.closeTo(main.width, 1);
            } else {
              expect(sidebar.right, 'sidebar a la izquierda del main').to.be.at.most(main.left + 1);
              expect(sidebar.top, 'misma fila').to.be.closeTo(main.top, 1);
            }
          });
        });
      });

      it('permite navegar por el sidebar', () => {
        const page = new BasePage().open(visitOptions);
        ['tabs', 'pagination', 'form-advanced'].forEach((id) => {
          page.sidebar.goTo(id);
          page.layout.shouldDisplayOnly(id);
        });
      });

      it('el modal se ajusta al viewport', () => {
        const modal = new ModalPage().open(visitOptions);
        modal.openModal();
        cy.get('#exampleModal .modal-dialog').then(($dialog) => {
          const rect = $dialog[0].getBoundingClientRect();
          expect(rect.left).to.be.at.least(0);
          expect(rect.right).to.be.at.most(width);
        });
        modal.closeWithButton().shouldBeClosed();
      });

      it('el carrusel no excede el ancho del viewport', () => {
        const carousel = new CarouselPage().open(visitOptions);
        carousel.pauseAutoplay();
        carousel.activeItem.find('img').then(($img) => {
          expect($img[0].getBoundingClientRect().right).to.be.at.most(width);
        });
      });

      it('completa el formulario avanzado', () => {
        const form = new AdvancedFormPage().open(visitOptions);
        form.fillForm(data.validUser).submit();
        form.shouldBeSubmittedSuccessfully(data.messages.advancedSuccess);
      });
    });
  });
});
