import BasePage from '../BasePage';

const selectors = {
  cards: '.flip-card',
  inner: '.flip-card-inner',
  front: '.flip-card-front',
  back: '.flip-card-back',
};

/** "Texto & Multimedia" section: cards that flip on click. */
export default class FlipCardsPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('random');
  }

  get cards() {
    return this.find(selectors.cards);
  }

  card(index) {
    return this.cards.eq(index);
  }

  inner(index) {
    return this.card(index).find(selectors.inner);
  }

  /**
   * The .flip-card container collapses to 0px height because both faces are absolutely
   * positioned (see BUG-06), so the user actually clicks the face that is showing.
   * The click bubbles up to the .flip-card listener.
   */
  flip(index) {
    this.inner(index).then(($inner) => {
      const face = $inner.hasClass('flipped') ? selectors.back : selectors.front;
      cy.wrap($inner).find(face).click();
    });
    return this;
  }

  shouldBeFlipped(index) {
    this.inner(index).should('have.class', 'flipped');
    return this;
  }

  shouldNotBeFlipped(index) {
    this.inner(index).should('not.have.class', 'flipped');
    return this;
  }
}
