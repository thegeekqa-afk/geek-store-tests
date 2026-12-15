import { CarouselPage } from '../../pages';

describe('Carousel', { tags: ['@regression', '@components'] }, () => {
  const page = new CarouselPage();
  const TOTAL_SLIDES = 3;

  context('manual navigation', () => {
    beforeEach(() => {
      page.open();
      page.pauseAutoplay();
      page.shouldShowSlide(0);
    });

    it('contains 3 slides with images and only one active', { tags: '@smoke' }, () => {
      page.items.should('have.length', TOTAL_SLIDES);
      page.items.find('img').should('have.length', TOTAL_SLIDES);
      page.activeItem.should('have.length', 1).find('img').should('be.visible');
    });

    it('moves to the next slide with the "next" control', { tags: '@smoke' }, () => {
      page.next().shouldShowSlide(1);
    });

    it('moves back with the "prev" control and wraps to the last slide', () => {
      page.prev().shouldShowSlide(TOTAL_SLIDES - 1);
    });

    it('cycles through every slide and loops back to the first', () => {
      for (let i = 1; i <= TOTAL_SLIDES; i += 1) {
        page.next().shouldShowSlide(i % TOTAL_SLIDES);
      }
    });

    it('returns to the initial slide after next + prev', () => {
      page.next().shouldShowSlide(1);
      page.prev().shouldShowSlide(0);
    });
  });

  context('autoplay', { tags: '@slow' }, () => {
    it('advances automatically without user interaction', () => {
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
