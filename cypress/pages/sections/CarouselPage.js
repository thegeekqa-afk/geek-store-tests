import BasePage from '../BasePage';

const selectors = {
  carousel: '#myCarousel',
  items: '#myCarousel .carousel-item',
  activeItem: '#myCarousel .carousel-item.active',
  next: '#myCarousel .carousel-control-next',
  prev: '#myCarousel .carousel-control-prev',
};

export default class CarouselPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('carousel');
  }

  get carousel() {
    return cy.get(selectors.carousel);
  }

  get items() {
    return cy.get(selectors.items);
  }

  get activeItem() {
    return cy.get(selectors.activeItem);
  }

  /**
   * The carousel auto-plays (data-bs-ride="carousel"). Pausing it makes manual
   * navigation assertions deterministic.
   */
  pauseAutoplay() {
    cy.window().then((win) => {
      const el = win.document.querySelector(selectors.carousel);
      win.bootstrap.Carousel.getOrCreateInstance(el).pause();
    });
    return this;
  }

  next() {
    cy.get(selectors.next).click();
    return this;
  }

  prev() {
    cy.get(selectors.prev).click();
    return this;
  }

  /** Yields the index of the active slide. */
  activeIndex() {
    return this.items.then(($items) => $items.index($items.filter('.active')));
  }

  shouldShowSlide(index) {
    this.items.eq(index).should('have.class', 'active');
    cy.get(selectors.activeItem).should('have.length', 1);
    // A slide transition is complete when no item keeps the transient classes.
    cy.get(`${selectors.items}.carousel-item-next, ${selectors.items}.carousel-item-prev`).should(
      'not.exist',
    );
    return this;
  }
}
