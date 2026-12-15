import { BasePage, ModalPage, CarouselPage, AdvancedFormPage } from '../../pages';
import devices from '../../fixtures/devices.json';
import data from '../../fixtures/formData.json';

/** Bootstrap `md` breakpoint: below it the .col-md-* columns stack vertically. */
const MD_BREAKPOINT = 768;

/**
 * Device emulation: every profile in devices.json is exercised in the current browser.
 * Viewport is set with cy.viewport and navigator.userAgent is emulated in the page so
 * UA-dependent code paths would also be covered.
 *
 * On stacked layouts (< md) the sticky, full-height sidebar covers the section content
 * (BUG-07), so content interactions on those devices are tagged @bug.
 */
describe('Responsive / device emulation', { tags: ['@cross-browser', '@responsive'] }, () => {
  Object.values(devices).forEach((device) => {
    const { width, height } = device.viewport;
    const stacked = width < MD_BREAKPOINT;
    const contentInteractionTags = stacked ? ['@bug'] : [];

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

      it('loads without horizontal overflow', { tags: '@smoke' }, () => {
        new BasePage().open(visitOptions);
        cy.assertNoHorizontalScroll();
        if (device.userAgent) {
          cy.window().its('navigator.userAgent').should('eq', device.userAgent);
        }
      });

      it(`renders the sidebar ${stacked ? 'stacked above' : 'next to'} the content`, () => {
        const page = new BasePage().open(visitOptions);
        page.sidebar.root.then(($sidebar) => {
          page.layout.main.then(($main) => {
            const sidebar = $sidebar[0].getBoundingClientRect();
            const main = $main[0].getBoundingClientRect();
            if (stacked) {
              expect(sidebar.bottom, 'sidebar above main').to.be.at.most(main.top + 1);
              expect(sidebar.width, 'full-width sidebar').to.be.closeTo(main.width, 1);
            } else {
              expect(sidebar.right, 'sidebar left of main').to.be.at.most(main.left + 1);
              expect(sidebar.top, 'same row').to.be.closeTo(main.top, 1);
            }
          });
        });
      });

      it('navigates through the sidebar', () => {
        const page = new BasePage().open(visitOptions);
        ['tabs', 'pagination', 'form-advanced'].forEach((id) => {
          page.sidebar.goTo(id);
          page.layout.shouldDisplayOnly(id);
        });
      });

      it('keeps section content reachable (not covered by the sidebar)', { tags: contentInteractionTags }, () => {
        const modal = new ModalPage().open(visitOptions);
        modal.openButton.scrollIntoView().then(($btn) => {
          const rect = $btn[0].getBoundingClientRect();
          const topElement = $btn[0].ownerDocument.elementFromPoint(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
          );
          expect($btn[0].contains(topElement), 'button is the topmost element').to.be.true;
        });
      });

      it('fits the modal inside the viewport', { tags: contentInteractionTags }, () => {
        const modal = new ModalPage().open(visitOptions);
        modal.openModal();
        cy.get('#exampleModal .modal-dialog').then(($dialog) => {
          const rect = $dialog[0].getBoundingClientRect();
          expect(rect.left).to.be.at.least(0);
          expect(rect.right).to.be.at.most(width);
        });
        modal.closeWithButton().shouldBeClosed();
      });

      it('keeps the carousel within the viewport width', () => {
        const carousel = new CarouselPage().open(visitOptions);
        carousel.pauseAutoplay();
        carousel.activeItem.find('img').then(($img) => {
          expect($img[0].getBoundingClientRect().right).to.be.at.most(width);
        });
      });

      it('completes the advanced form', { tags: contentInteractionTags }, () => {
        const form = new AdvancedFormPage().open(visitOptions);
        form.fillForm(data.validUser).submit();
        form.shouldBeSubmittedSuccessfully(data.messages.advancedSuccess);
      });
    });
  });
});
