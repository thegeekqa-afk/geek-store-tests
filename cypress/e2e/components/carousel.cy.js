import { CarouselPage } from '../../pages';

describe('Carrusel', { tags: ['@regression', '@components'] }, () => {
  const page = new CarouselPage();
  const TOTAL_SLIDES = 3;

  context('navegación manual', () => {
    beforeEach(() => {
      page.open();
      page.pauseAutoplay();
      page.shouldShowSlide(0);
    });

    it('contiene 3 slides con imagen y solo una activa', { tags: '@smoke' }, () => {
      page.items.should('have.length', TOTAL_SLIDES);
      page.items.find('img').should('have.length', TOTAL_SLIDES);
      page.activeItem.should('have.length', 1).find('img').should('be.visible');
    });

    it('avanza a la siguiente slide con el control "next"', { tags: '@smoke' }, () => {
      page.next().shouldShowSlide(1);
    });

    it('retrocede con el control "prev" y hace wrap a la última slide', () => {
      page.prev().shouldShowSlide(TOTAL_SLIDES - 1);
    });

    it('recorre todas las slides y vuelve a la primera (loop)', () => {
      for (let i = 1; i <= TOTAL_SLIDES; i += 1) {
        page.next().shouldShowSlide(i % TOTAL_SLIDES);
      }
    });

    it('next seguido de prev regresa a la slide inicial', () => {
      page.next().shouldShowSlide(1);
      page.prev().shouldShowSlide(0);
    });
  });

  context('autoplay', { tags: '@slow' }, () => {
    it('avanza automáticamente sin interacción del usuario', () => {
      page.open();
      // Bootstrap's default interval is 5s; allow some margin.
      page.activeIndex().then((initial) => {
        cy.get(CarouselPage.selectors.activeItem, { timeout: 12000 }).should(($active) => {
          expect($active.parent().children().index($active)).not.to.eq(initial);
        });
      });
    });
  });
});
